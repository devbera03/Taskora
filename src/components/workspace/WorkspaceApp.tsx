'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CircleAlert,
  Loader2,
  Plus,
  SearchX,
  Sparkles,
} from 'lucide-react';
import type { TaskFormValues } from '@/components/tasks/TaskForm';
import {
  useBoardsQuery,
  useCreateBoard,
  useCreateTask,
  useDeleteBoard,
  useDeleteTask,
  useReorderTasks,
  useTasksQuery,
  useUpdateTask,
  type Task,
  type TaskPriority,
  type TaskStatus,
} from '@/react-query/hooks';
import {
  daysUntilDue,
  filterTasks,
  formatDueDate,
  sortTasks,
} from '@/lib/task-utils';
import type { Board } from '@/lib/task-types';
import { TopBar, AppsMenu } from './TopBar';
import { IconRail } from './IconRail';
import { WorkspaceSidebar } from './WorkspaceSidebar';
import {
  SpaceHeader,
  ViewTabs,
  WorkspaceToolbar,
} from './WorkspaceToolbar';
import { ListView } from './ListView';
import { BoardView } from './BoardView';
import { OverviewView } from './OverviewView';
import { TaskComposer } from './TaskComposer';
import { TaskDetailDrawer } from './TaskDetailDrawer';
import { ChatPanel } from './ChatPanel';
import { BrainPanel } from './BrainPanel';
import type {
  FilterState,
  MenuId,
  RightPanel,
  SortState,
  ViewMode,
  WorkspaceNotification,
} from './types';

const BOARD_COLORS = ['#7b68ee', '#0091ff', '#fd9a46', '#fa24ce', '#1ea672', '#fc6d7b'];

const DEFAULT_SORT: SortState = { key: 'manual', direction: 'asc' };

export function WorkspaceApp() {
  const [activeBoardId, setActiveBoardId] = useState('all');
  const [activeView, setActiveView] = useState<ViewMode>('list');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState<TaskPriority | ''>('');
  const [assignee, setAssignee] = useState('all');
  const [sort, setSort] = useState<SortState>(DEFAULT_SORT);
  const [rightPanel, setRightPanel] = useState<RightPanel>(null);
  const [openMenu, setOpenMenu] = useState<MenuId>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [composer, setComposer] = useState<{
    status: TaskStatus;
    boardId: string | null;
  } | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const today = useMemo(() => new Date(), []);

  const boardsQuery = useBoardsQuery();
  const tasksQuery = useTasksQuery({
    boardId: activeBoardId === 'all' ? undefined : activeBoardId,
    page,
    limit: 50,
  });

  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();
  const reorderTasks = useReorderTasks();
  const createBoard = useCreateBoard();
  const deleteBoard = useDeleteBoard();

  const boards = useMemo<Board[]>(() => boardsQuery.data ?? [], [boardsQuery.data]);
  const tasksData = tasksQuery.data;
  const tasks = useMemo<Task[]>(() => tasksData?.tasks ?? [], [tasksData]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    []
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        if (document.querySelector('[aria-modal="true"]')) return;
        event.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      }
      if (event.key === 'Escape') {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filters: FilterState = { search, priority, assignee };

  const hasActiveFilters = Boolean(
    search.trim() || priority || assignee !== 'all'
  );

  const visibleTasks = useMemo(
    () =>
      sortTasks(
        filterTasks(tasks, {
          search,
          priority,
          assignee,
        }),
        sort
      ),
    [tasks, search, priority, assignee, sort]
  );

  const notifications = useMemo<WorkspaceNotification[]>(() => {
    const items: Array<WorkspaceNotification & { rank: number; due: string }> = [];
    for (const task of tasks) {
      if (task.status === 'done') continue;
      const diff = daysUntilDue(task.dueDate, today);
      const due = formatDueDate(task.dueDate, today);
      if (diff !== null && diff < 0) {
        items.push({
          id: `overdue-${task.id}`,
          taskId: task.id,
          kind: 'overdue',
          title: `Overdue: ${task.title}`,
          detail: `Was due ${due.label} · ${task.assignee}`,
          rank: 0,
          due: task.dueDate ?? '',
        });
      } else if (diff !== null && diff <= 7) {
        items.push({
          id: `due-${task.id}`,
          taskId: task.id,
          kind: 'due-soon',
          title: `${diff === 0 ? 'Due today' : 'Due soon'}: ${task.title}`,
          detail: `Due ${due.label} · ${task.assignee}`,
          rank: 1,
          due: task.dueDate ?? '',
        });
      } else if (task.priority === 'urgent') {
        items.push({
          id: `urgent-${task.id}`,
          taskId: task.id,
          kind: 'urgent',
          title: `Urgent: ${task.title}`,
          detail: `Marked urgent · ${task.assignee}`,
          rank: 2,
          due: task.dueDate ?? '9999-12-31',
        });
      }
    }
    return items
      .sort((a, b) => a.rank - b.rank || a.due.localeCompare(b.due))
      .slice(0, 8);
  }, [tasks, today]);

  const activeBoard = boards.find((board) => board.id === activeBoardId);
  const spaceName = activeBoard?.name ?? 'All Tasks';
  const selectedTask = selectedTaskId
    ? tasks.find((task) => task.id === selectedTaskId) ?? null
    : null;

  const toggleMenu = useCallback((menu: Exclude<MenuId, null>) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  }, []);

  const closeMenu = useCallback(() => setOpenMenu(null), []);

  const handleTogglePanel = useCallback((panel: 'chat' | 'brain') => {
    setRightPanel((current) => (current === panel ? null : panel));
    setOpenMenu(null);
    setSidebarOpen(false);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearch('');
    setPriority('');
    setAssignee('all');
    setPage(1);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  const handleSetPriority = useCallback((value: TaskPriority | '') => {
    setPriority(value);
    setPage(1);
  }, []);

  const handleSetAssignee = useCallback((value: string) => {
    setAssignee(value);
    setPage(1);
  }, []);

  const handleSelectBoard = useCallback((id: string) => {
    setActiveBoardId(id);
    setPage(1);
    setSelectedTaskId(null);
    setOpenMenu(null);
  }, []);

  const handleGoHome = useCallback(() => {
    setActiveBoardId('all');
    setActiveView('list');
    setPage(1);
    setSelectedTaskId(null);
    setRightPanel(null);
    setOpenMenu(null);
  }, []);

  const handleMyTasks = useCallback(() => {
    handleClearFilters();
    setAssignee('Dev Bera');
    setActiveBoardId('all');
    setActiveView('list');
    setPage(1);
    setRightPanel(null);
    setOpenMenu(null);
  }, [handleClearFilters]);

  const handleOpenNotifications = useCallback(() => {
    setSidebarOpen(false);
    setOpenMenu('notifications');
  }, []);

  const handleNotificationClick = useCallback((taskId: string) => {
    setSelectedTaskId(taskId);
    setOpenMenu(null);
  }, []);

  const handleShare = useCallback(async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard');
    } catch {
      showToast("Couldn't copy link");
    }
  }, [showToast]);

  const openComposer = useCallback(
    (status: TaskStatus) => {
      const boardId =
        activeBoardId !== 'all' ? activeBoardId : boards[0]?.id ?? '';
      setComposer({ status, boardId: boardId || null });
      setOpenMenu(null);
    },
    [activeBoardId, boards]
  );

  const handleCreateTask = useCallback(
    async (values: TaskFormValues) => {
      await createTask.mutateAsync({
        title: values.title,
        description: values.description,
        priority: values.priority,
        dueDate: values.dueDate || null,
        status: values.status,
        boardId: values.boardId || null,
        assignee: values.assignee,
      });
      showToast('Task created');
    },
    [createTask, showToast]
  );

  const handleUpdateTask = useCallback(
    (id: string, patch: Partial<Task>) => {
      updateTask.mutate(
        {
          id,
          title: patch.title,
          description: patch.description,
          priority: patch.priority,
          status: patch.status,
          dueDate: patch.dueDate,
          order: patch.order,
          boardId: patch.boardId,
          assignee: patch.assignee,
        },
        {
          onError: (error) =>
            showToast(
              error instanceof Error ? error.message : 'Could not update task'
            ),
        }
      );
    },
    [updateTask, showToast]
  );

  const handleDeleteTask = useCallback(
    (id: string) => {
      setSelectedTaskId((current) => (current === id ? null : current));
      const wasLastTaskOnPage = Boolean(
        tasksData && tasksData.page > 1 && tasksData.tasks.length <= 1
      );
      deleteTask.mutate(id, {
        onSuccess: () => {
          showToast('Task deleted');
          if (wasLastTaskOnPage) {
            setPage((current) => Math.max(1, current - 1));
          }
        },
        onError: (error) =>
          showToast(
            error instanceof Error ? error.message : 'Could not delete task'
          ),
      });
    },
    [deleteTask, showToast, tasksData]
  );

  const handleReorder = useCallback(
    (columns: Record<TaskStatus, string[]>) => {
      reorderTasks.mutate(columns, {
        onError: (error) =>
          showToast(
            error instanceof Error ? error.message : 'Could not reorder tasks'
          ),
      });
    },
    [reorderTasks, showToast]
  );

  const handleCreateBoard = useCallback(
    async (name: string) => {
      const color = BOARD_COLORS[boards.length % BOARD_COLORS.length];
      const board = await createBoard.mutateAsync({ name, color });
      setActiveBoardId(board.id);
      setActiveView('list');
      setPage(1);
      setSelectedTaskId(null);
      showToast(`Space “${board.name}” created`);
      return board;
    },
    [boards.length, createBoard, showToast]
  );

  const handleDeleteBoard = useCallback(
    (id: string) => {
      const board = boards.find((item) => item.id === id);
      if (activeBoardId === id) {
        setActiveBoardId('all');
        setPage(1);
        setSelectedTaskId(null);
      }
      deleteBoard.mutate(id, {
        onSuccess: () => showToast(`Space “${board?.name ?? ''}” deleted`),
        onError: (error) =>
          showToast(
            error instanceof Error ? error.message : 'Could not delete space'
          ),
      });
    },
    [activeBoardId, boards, deleteBoard, showToast]
  );

  const handleSpacesRail = useCallback(() => {
    setRightPanel(null);
    if (activeBoardId === 'all' && boards.length > 0) {
      handleSelectBoard(boards[0].id);
    }
  }, [activeBoardId, boards, handleSelectBoard]);

  const pagerVisible = Boolean(tasksData && tasksData.totalPages > 1);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#f7f7f8] font-ui text-ink">
      <TopBar
        search={search}
        onSearchChange={handleSearchChange}
        searchInputRef={searchInputRef}
        rightPanel={rightPanel}
        onTogglePanel={handleTogglePanel}
        openMenu={openMenu}
        onToggleMenu={toggleMenu}
        onCloseMenu={closeMenu}
        onOpenSidebar={() => {
          setOpenMenu(null);
          setSidebarOpen(true);
        }}
        notifications={notifications}
        onNotificationClick={handleNotificationClick}
        onMyTasks={handleMyTasks}
        onClearFilters={handleClearFilters}
      />

      {openMenu && (
        <div
          className="fixed inset-0 z-30"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <div className="flex min-h-0 flex-1 gap-2 px-2 pb-2">
        <IconRail
          activeBoardId={activeBoardId}
          rightPanel={rightPanel}
          openMenu={openMenu}
          onGoHome={handleGoHome}
          onOpenSpaces={handleSpacesRail}
          onTogglePanel={handleTogglePanel}
          onToggleApps={() => toggleMenu('apps')}
        />

        <WorkspaceSidebar
          boards={boards}
          activeBoardId={activeBoardId}
          activeAssignee={assignee}
          isLoading={boardsQuery.isLoading}
          notificationsCount={notifications.length}
          onSelectBoard={handleSelectBoard}
          onGoHome={handleGoHome}
          onMyTasks={handleMyTasks}
          onShowNotifications={handleOpenNotifications}
          onCreateBoard={handleCreateBoard}
          onDeleteBoard={handleDeleteBoard}
          onOpenChat={() => handleTogglePanel('chat')}
          mobileOpen={sidebarOpen}
          onCloseMobile={() => setSidebarOpen(false)}
        />

        <main className="flex min-w-0 flex-1 flex-col rounded-[20px] border border-line bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
          <div className="shrink-0">
            <SpaceHeader
              activeBoard={activeBoard}
              spaceName={spaceName}
              onShare={handleShare}
            />
            <ViewTabs
              activeView={activeView}
              onSelectView={(view) => {
                setActiveView(view);
                setOpenMenu(null);
              }}
            />
            <WorkspaceToolbar
              filters={filters}
              sort={sort}
              openMenu={openMenu}
              onToggleMenu={toggleMenu}
              onSetPriority={handleSetPriority}
              onSetAssignee={handleSetAssignee}
              onSetSort={setSort}
              onClearFilters={handleClearFilters}
              onAddTask={() => openComposer('backlog')}
            />
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto rounded-b-[20px]">
            {tasksQuery.isLoading ? (
              <div
                role="status"
                className="flex flex-col items-center justify-center gap-3 py-24 text-[13px] text-muted-ink"
              >
                <Loader2 className="h-5 w-5 animate-spin text-brand" aria-hidden="true" />
                Loading tasks...
              </div>
            ) : tasksQuery.isError ? (
              <div
                role="alert"
                className="mx-4 my-5 rounded-2xl border border-[#ffd5d5] bg-[#fff6f6] p-5 sm:mx-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ffefef] text-[#c62a2f]">
                    <CircleAlert className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-bold text-ink">
                      Could not load tasks
                    </p>
                    <p className="mt-1 text-[12.5px] text-muted-ink">
                      {(tasksQuery.error as Error).message}
                    </p>
                    <button
                      type="button"
                      onClick={() => void tasksQuery.refetch()}
                      className="mt-3 rounded-lg bg-ink px-3 py-1.5 text-[12px] font-semibold text-white transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              </div>
            ) : tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#f0edff,#e6f4ff)] text-brand-deep">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-[19px] font-bold tracking-[-0.02em] text-ink">
                  No tasks in this space yet
                </h2>
                <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-muted-ink">
                  Create your first task to start tracking progress. It will show up in every view.
                </p>
                <button
                  type="button"
                  onClick={() => openComposer('backlog')}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add Task
                </button>
              </div>
            ) : hasActiveFilters && visibleTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cloud text-muted-ink">
                  <SearchX className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-[19px] font-bold tracking-[-0.02em] text-ink">
                  No tasks match your filters
                </h2>
                <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-muted-ink">
                  Try another search, or clear the active filters to see all {tasks.length} tasks
                  {activeBoard ? ` in ${activeBoard.name}` : ''}.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-5 rounded-xl border border-line bg-white px-4 py-2.5 text-[13px] font-semibold text-ink transition hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                {activeView === 'list' && (
                  <ListView
                    tasks={visibleTasks}
                    onOpenTask={(taskId) => {
                      setOpenMenu(null);
                      setSelectedTaskId(taskId);
                    }}
                    onUpdateTask={handleUpdateTask}
                    onDeleteTask={handleDeleteTask}
                    onAddTask={openComposer}
                  />
                )}
                {activeView === 'board' && (
                  <BoardView
                    tasks={visibleTasks}
                    onOpenTask={(taskId) => {
                      setOpenMenu(null);
                      setSelectedTaskId(taskId);
                    }}
                    onUpdateTask={handleUpdateTask}
                    onDeleteTask={handleDeleteTask}
                    onAddTask={openComposer}
                    onReorder={handleReorder}
                  />
                )}
                {activeView === 'overview' && (
                  <OverviewView tasks={visibleTasks} spaceName={spaceName} />
                )}

                {pagerVisible && tasksData && (
                  <div className="flex items-center justify-between border-t border-line px-5 py-3 text-[12px] text-muted-ink">
                    <span>
                      Page {tasksData.page} of {tasksData.totalPages} · {tasksData.total}{' '}
                      {tasksData.total === 1 ? 'task' : 'tasks'}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={tasksData.page <= 1}
                        onClick={() => setPage((current) => Math.max(1, current - 1))}
                        className="rounded-lg border border-line px-3 py-1.5 font-semibold text-ink transition hover:bg-cloud disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        disabled={tasksData.page >= tasksData.totalPages}
                        onClick={() => setPage((current) => current + 1)}
                        className="rounded-lg border border-line px-3 py-1.5 font-semibold text-ink transition hover:bg-cloud disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </main>

        {rightPanel && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/30 xl:hidden"
              onClick={() => setRightPanel(null)}
              aria-hidden="true"
            />
            <div className="fixed bottom-2 right-2 top-2 z-40 w-[calc(100%-1rem)] max-w-[380px] xl:static xl:z-auto xl:w-[332px] xl:max-w-none xl:shrink-0">
              {rightPanel === 'chat' ? (
                <ChatPanel onClose={() => setRightPanel(null)} />
              ) : (
                <BrainPanel tasks={tasks} onClose={() => setRightPanel(null)} />
              )}
            </div>
          </>
        )}
      </div>

      {openMenu === 'apps' && (
        <AppsMenu
          onSelectView={(view) => {
            setActiveView(view);
            setOpenMenu(null);
          }}
          onTogglePanel={handleTogglePanel}
          onClose={closeMenu}
        />
      )}

      {composer && (
        <TaskComposer
          key={`${composer.status}-${composer.boardId ?? 'none'}`}
          boards={boards.map((board) => ({ id: board.id, name: board.name }))}
          defaultBoardId={composer.boardId ?? ''}
          defaultStatus={composer.status}
          onSubmit={handleCreateTask}
          onClose={() => setComposer(null)}
        />
      )}

      {selectedTask && (
        <TaskDetailDrawer
          key={selectedTask.id}
          task={selectedTask}
          boards={boards}
          onClose={() => setSelectedTaskId(null)}
          onUpdate={(patch) => handleUpdateTask(selectedTask.id, patch)}
          onDelete={() => handleDeleteTask(selectedTask.id)}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-[#202020] px-4 py-2.5 text-[12.5px] font-medium text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.55)]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

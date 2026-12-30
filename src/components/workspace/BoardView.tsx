'use client';

import { useMemo } from 'react';
import {
  closestCorners,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  ChevronLeft,
  ChevronRight,
  GripVertical,
  MessageSquare,
  Paperclip,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  STATUS_META,
  TASK_STATUSES,
  groupTasksByStatus,
  type Task,
  type TaskStatus,
} from '@/lib/task-utils';
import { Avatar, DueDate, PriorityBadge, StatusPill } from './ui';

interface BoardViewProps {
  tasks: Task[];
  onOpenTask: (taskId: string) => void;
  onUpdateTask: (taskId: string, patch: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
  onAddTask: (status: TaskStatus) => void;
  onReorder: (columns: Record<TaskStatus, string[]>) => void;
}

interface SortableCardProps {
  task: Task;
  today: Date;
  onOpenTask: (taskId: string) => void;
  onUpdateTask: (taskId: string, patch: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
}

function SortableTaskCard({
  task,
  today,
  onOpenTask,
  onUpdateTask,
  onDeleteTask,
}: SortableCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({
      id: task.id,
      data: { type: 'task', status: task.status },
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const statusIndex = TASK_STATUSES.indexOf(task.status);
  const prevStatus = statusIndex > 0 ? TASK_STATUSES[statusIndex - 1] : null;
  const nextStatus =
    statusIndex < TASK_STATUSES.length - 1 ? TASK_STATUSES[statusIndex + 1] : null;

  const comments = task.commentCount ?? 0;
  const attachments = task.attachmentCount ?? 0;

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`rounded-xl border bg-white p-3 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-shadow ${
        isDragging
          ? 'z-10 border-brand/50 opacity-70 shadow-[0_18px_40px_-18px_rgba(123,104,238,0.6)]'
          : 'border-line hover:shadow-[0_8px_24px_-16px_rgba(32,32,32,0.25)]'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => onOpenTask(task.id)}
          className="min-w-0 flex-1 text-left text-[13.5px] font-semibold leading-snug text-ink transition hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 rounded-sm"
        >
          {task.title}
        </button>
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Drag ${task.title}`}
          className="-mr-1 -mt-1 inline-flex h-6 w-6 shrink-0 cursor-grab touch-none items-center justify-center rounded-md text-faint transition hover:bg-cloud hover:text-muted-ink active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <GripVertical className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {task.description && (
        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-muted-ink">
          {task.description}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <PriorityBadge priority={task.priority} />
        <DueDate dueDate={task.dueDate} today={today} />
        {comments > 0 && (
          <span className="inline-flex items-center gap-0.5 text-[11px] text-faint" title={`${comments} comments`}>
            <MessageSquare className="h-3 w-3" aria-hidden="true" />
            {comments}
          </span>
        )}
        {attachments > 0 && (
          <span className="inline-flex items-center gap-0.5 text-[11px] text-faint" title={`${attachments} attachments`}>
            <Paperclip className="h-3 w-3" aria-hidden="true" />
            {attachments}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#f4f4f5] pt-2.5">
        <Avatar name={task.assignee} size="sm" />
        <div className="flex items-center gap-0.5">
          {prevStatus && (
            <button
              type="button"
              onClick={() => onUpdateTask(task.id, { status: prevStatus })}
              aria-label={`Move ${task.title} to ${STATUS_META[prevStatus].label}`}
              title={`Move to ${STATUS_META[prevStatus].label}`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-faint transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          {nextStatus && (
            <button
              type="button"
              onClick={() => onUpdateTask(task.id, { status: nextStatus })}
              aria-label={`Move ${task.title} to ${STATUS_META[nextStatus].label}`}
              title={`Move to ${STATUS_META[nextStatus].label}`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-faint transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onDeleteTask(task.id)}
            aria-label={`Delete ${task.title}`}
            title="Delete task"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-faint transition hover:bg-[#ffefef] hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

function BoardColumn({
  status,
  tasks,
  today,
  onOpenTask,
  onUpdateTask,
  onDeleteTask,
  onAddTask,
}: {
  status: TaskStatus;
  tasks: Task[];
  today: Date;
  onOpenTask: (taskId: string) => void;
  onUpdateTask: (taskId: string, patch: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
  onAddTask: (status: TaskStatus) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: `column:${status}`,
    data: { type: 'column', status },
  });
  const meta = STATUS_META[status];

  return (
    <section
      ref={setNodeRef}
      aria-label={`${meta.label} column`}
      className={`flex min-h-[380px] flex-col rounded-2xl border p-2.5 transition-colors ${
        isOver
          ? 'border-brand/40 bg-[#f3f0ff]'
          : 'border-[#efefef] bg-[#f7f7f8]'
      }`}
    >
      <header className="mb-2 flex items-center gap-2 px-1 py-0.5">
        <StatusPill status={status} />
        <span className="rounded-md bg-white px-1.5 py-0.5 text-[11px] font-semibold text-muted-ink">
          {tasks.length}
        </span>
        <button
          type="button"
          onClick={() => onAddTask(status)}
          aria-label={`Add task to ${meta.label}`}
          title={`Add task to ${meta.label}`}
          className="ml-auto inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-ink transition hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </header>

      <SortableContext
        items={tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-1 flex-col gap-2">
          {tasks.map((task) => (
            <SortableTaskCard
              key={task.id}
              task={task}
              today={today}
              onOpenTask={onOpenTask}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
            />
          ))}
          {tasks.length === 0 && (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#dcdce0] p-4 text-center text-[12px] text-faint">
              <span>Drop tasks here</span>
              <button
                type="button"
                onClick={() => onAddTask(status)}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[12px] font-semibold text-muted-ink shadow-sm transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add task
              </button>
            </div>
          )}
        </div>
      </SortableContext>
    </section>
  );
}

export function BoardView({
  tasks,
  onOpenTask,
  onUpdateTask,
  onDeleteTask,
  onAddTask,
  onReorder,
}: BoardViewProps) {
  const today = useMemo(() => new Date(), []);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const columns = useMemo(() => groupTasksByStatus(tasks), [tasks]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);
    const activeTask = tasks.find((task) => task.id === activeId);
    if (!activeTask) return;

    const activeStatus = activeTask.status;
    let overStatus: TaskStatus;
    if (overId.startsWith('column:')) {
      overStatus = overId.slice('column:'.length) as TaskStatus;
    } else {
      const overTask = tasks.find((task) => task.id === overId);
      if (!overTask) return;
      overStatus = overTask.status;
    }
    if (!TASK_STATUSES.includes(overStatus)) return;

    if (activeId === overId) return;

    const next: Record<TaskStatus, string[]> = {
      backlog: columns.backlog.map((task) => task.id),
      'in-progress': columns['in-progress'].map((task) => task.id),
      done: columns.done.map((task) => task.id),
    };

    if (activeStatus === overStatus) {
      if (overId.startsWith('column:')) {
        const oldIndex = next[activeStatus].indexOf(activeId);
        if (oldIndex === -1) return;
        next[activeStatus] = arrayMove(
          next[activeStatus],
          oldIndex,
          next[activeStatus].length - 1
        );
      } else {
        const oldIndex = next[activeStatus].indexOf(activeId);
        const newIndex = next[activeStatus].indexOf(overId);
        if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return;
        next[activeStatus] = arrayMove(next[activeStatus], oldIndex, newIndex);
      }
    } else {
      next[activeStatus] = next[activeStatus].filter((id) => id !== activeId);
      const target = next[overStatus];
      let insertIndex = target.length;
      if (!overId.startsWith('column:')) {
        const index = target.indexOf(overId);
        if (index !== -1) insertIndex = index;
      }
      target.splice(insertIndex, 0, activeId);
    }

    onReorder(next);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
    >
      <div className="grid gap-3 p-3 md:grid-cols-3 sm:p-4">
        {TASK_STATUSES.map((status) => (
          <BoardColumn
            key={status}
            status={status}
            tasks={columns[status]}
            today={today}
            onOpenTask={onOpenTask}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
            onAddTask={onAddTask}
          />
        ))}
      </div>
    </DndContext>
  );
}

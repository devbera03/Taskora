'use client';

import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BarChart3,
  Check,
  ChevronDown,
  LayoutGrid,
  List,
  Plus,
  Share2,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  ASSIGNEES,
  PRIORITY_META,
  TASK_PRIORITIES,
  type Board,
  type TaskPriority,
} from '@/lib/task-utils';
import type { FilterState, MenuId, SortState, ViewMode } from './types';
import { Avatar } from './ui';

const VIEW_TABS: Array<{ id: ViewMode; label: string; icon: typeof List }> = [
  { id: 'list', label: 'List', icon: List },
  { id: 'board', label: 'Board', icon: LayoutGrid },
  { id: 'overview', label: 'Overview', icon: BarChart3 },
];

const SORT_LABELS: Record<SortState['key'], string> = {
  manual: 'Manual',
  priority: 'Priority',
  dueDate: 'Due date',
  title: 'Title',
};

export function SpaceHeader({
  activeBoard,
  spaceName,
  onShare,
}: {
  activeBoard: Board | undefined;
  spaceName: string;
  onShare: () => void;
}) {
  const boardColor = activeBoard?.color ?? '#7b68ee';
  return (
    <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-5">
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white shadow-sm"
          style={{
            background: activeBoard
              ? boardColor
              : 'linear-gradient(135deg,#fa24ce 0%,#7b68ee 55%,#0091ff 100%)',
          }}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
        </span>
        <h1 className="truncate font-display text-[17px] font-bold tracking-[-0.025em] text-ink sm:text-[18px]">
          {spaceName}
        </h1>
        <ChevronDown className="h-4 w-4 shrink-0 text-faint" aria-hidden="true" />
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <div className="hidden items-center -space-x-1.5 sm:flex" aria-label="Space members">
          {ASSIGNEES.map((person) => (
            <Avatar key={person} name={person} size="sm" />
          ))}
        </div>
        <button
          type="button"
          onClick={onShare}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-[12px] font-semibold text-ink transition hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
          Share
        </button>
      </div>
    </div>
  );
}

export function ViewTabs({
  activeView,
  onSelectView,
}: {
  activeView: ViewMode;
  onSelectView: (view: ViewMode) => void;
}) {
  return (
    <div className="mt-3 flex items-center justify-between gap-2 border-b border-line px-4 sm:px-5">
      <div className="flex items-center gap-1" role="tablist" aria-label="Space views">
        {VIEW_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectView(tab.id)}
              className={`inline-flex items-center gap-1.5 border-b-2 px-2.5 pb-2.5 pt-1.5 text-[13px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:px-3 ${
                active
                  ? 'border-ink font-bold text-ink'
                  : 'border-transparent font-medium text-muted-ink hover:text-ink'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>
      <span className="hidden pb-2.5 text-[11px] font-medium text-faint md:block">
        Group: Status
      </span>
    </div>
  );
}

function FilterPopover({
  filters,
  onSetPriority,
  onSetAssignee,
  onClearFilters,
}: {
  filters: FilterState;
  onSetPriority: (priority: FilterState['priority']) => void;
  onSetAssignee: (assignee: string) => void;
  onClearFilters: () => void;
}) {
  const activeCount =
    (filters.priority ? 1 : 0) + (filters.assignee !== 'all' ? 1 : 0);
  return (
    <div
      role="dialog"
      aria-label="Filter tasks"
      className="animate-pop absolute left-0 top-11 z-40 w-[272px] rounded-2xl border border-line bg-white p-3.5 shadow-[0_24px_60px_-24px_rgba(32,32,32,0.35)]"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-[13px] font-bold text-ink">Filter tasks</h3>
        <button
          type="button"
          onClick={onClearFilters}
          disabled={activeCount === 0 && !filters.search}
          className="rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-brand-deep transition hover:bg-brand-soft disabled:pointer-events-none disabled:opacity-40"
        >
          Clear
        </button>
      </div>

      <p className="mt-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-faint">
        Priority
      </p>
      <div className="mt-1.5 grid grid-cols-2 gap-1.5">
        {TASK_PRIORITIES.map((priority) => {
          const selected = filters.priority === priority;
          return (
            <button
              key={priority}
              type="button"
              aria-pressed={selected}
              onClick={() => onSetPriority(selected ? '' : priority)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[12px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                selected
                  ? 'border-brand/50 bg-brand-soft text-brand-deep'
                  : 'border-line bg-white text-body hover:bg-cloud'
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: PRIORITY_META[priority].color }}
                aria-hidden="true"
              />
              {PRIORITY_META[priority].label}
            </button>
          );
        })}
      </div>

      <p className="mt-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-faint">
        Assignee
      </p>
      <div className="mt-1.5 space-y-0.5">
        <button
          type="button"
          aria-pressed={filters.assignee === 'all'}
          onClick={() => onSetAssignee('all')}
          className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
            filters.assignee === 'all'
              ? 'bg-brand-soft text-brand-deep'
              : 'text-body hover:bg-cloud'
          }`}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cloud text-[10px] font-bold text-muted-ink">
            All
          </span>
          Anyone
        </button>
        {ASSIGNEES.map((person) => {
          const selected = filters.assignee === person;
          return (
            <button
              key={person}
              type="button"
              aria-pressed={selected}
              onClick={() => onSetAssignee(selected ? 'all' : person)}
              className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                selected
                  ? 'bg-brand-soft text-brand-deep'
                  : 'text-body hover:bg-cloud'
              }`}
            >
              <Avatar name={person} size="sm" />
              {person}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SortPopover({
  sort,
  onSetSort,
}: {
  sort: SortState;
  onSetSort: (sort: SortState) => void;
}) {
  const keys: SortState['key'][] = ['manual', 'priority', 'dueDate', 'title'];
  return (
    <div
      role="dialog"
      aria-label="Sort tasks"
      className="animate-pop absolute left-0 top-11 z-40 w-[248px] rounded-2xl border border-line bg-white p-3.5 shadow-[0_24px_60px_-24px_rgba(32,32,32,0.35)]"
    >
      <h3 className="text-[13px] font-bold text-ink">Sort tasks</h3>
      <div className="mt-2 space-y-0.5">
        {keys.map((key) => {
          const selected = sort.key === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={selected}
              onClick={() => onSetSort({ ...sort, key })}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[12.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                selected
                  ? 'bg-brand-soft text-brand-deep'
                  : 'text-body hover:bg-cloud'
              }`}
            >
              {SORT_LABELS[key]}
              {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() =>
          onSetSort({
            ...sort,
            direction: sort.direction === 'asc' ? 'desc' : 'asc',
          })
        }
        aria-label={`Sort direction: ${sort.direction === 'asc' ? 'Ascending' : 'Descending'}. Toggle sort direction`}
        className="mt-2.5 flex w-full items-center justify-between rounded-lg border border-line bg-cloud px-2.5 py-2 text-[12px] font-semibold text-body transition hover:bg-[#f0f0f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <span className="inline-flex items-center gap-1.5">
          {sort.direction === 'asc' ? (
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {sort.direction === 'asc' ? 'Ascending' : 'Descending'}
        </span>
        <span className="text-[11px] font-medium text-faint">Click to flip</span>
      </button>
    </div>
  );
}

interface WorkspaceToolbarProps {
  filters: FilterState;
  sort: SortState;
  openMenu: MenuId;
  onToggleMenu: (menu: 'filter' | 'sort') => void;
  onSetPriority: (priority: TaskPriority | '') => void;
  onSetAssignee: (assignee: string) => void;
  onSetSort: (sort: SortState) => void;
  onClearFilters: () => void;
  onAddTask: () => void;
}

export function WorkspaceToolbar({
  filters,
  sort,
  openMenu,
  onToggleMenu,
  onSetPriority,
  onSetAssignee,
  onSetSort,
  onClearFilters,
  onAddTask,
}: WorkspaceToolbarProps) {
  const activeFilterCount =
    (filters.priority ? 1 : 0) +
    (filters.assignee !== 'all' ? 1 : 0) +
    (filters.search.trim() ? 1 : 0);

  const toolButton = (active: boolean) =>
    `inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[12px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
      active
        ? 'border-[#d9d2ff] bg-[#f4f1ff] text-brand-deep'
        : 'border-line bg-white text-muted-ink hover:bg-cloud hover:text-ink'
    }`;

  return (
    <div className="flex flex-wrap items-center gap-2 px-4 py-3 sm:px-5">
      <div className="relative">
        <button
          type="button"
          onClick={() => onToggleMenu('filter')}
          aria-label="Filter tasks"
          aria-expanded={openMenu === 'filter'}
          className={toolButton(openMenu === 'filter' || activeFilterCount > 0)}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          Filter
          {activeFilterCount > 0 && (
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold leading-none text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
        {openMenu === 'filter' && (
          <FilterPopover
            filters={filters}
            onSetPriority={onSetPriority}
            onSetAssignee={onSetAssignee}
            onClearFilters={onClearFilters}
          />
        )}
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => onToggleMenu('sort')}
          aria-label="Sort tasks"
          aria-expanded={openMenu === 'sort'}
          className={toolButton(openMenu === 'sort' || sort.key !== 'manual')}
        >
          <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
          Sort
          <span className="hidden font-medium text-faint sm:inline">
            · {SORT_LABELS[sort.key]}
          </span>
        </button>
        {openMenu === 'sort' && <SortPopover sort={sort} onSetSort={onSetSort} />}
      </div>

      {filters.priority && (
        <button
          type="button"
          onClick={() => onSetPriority('')}
          aria-label={`Clear priority filter: ${PRIORITY_META[filters.priority].label}`}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#d9d2ff] bg-brand-soft pl-2.5 pr-2 text-[11.5px] font-semibold text-brand-deep transition hover:bg-[#e7e2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: PRIORITY_META[filters.priority].color }}
            aria-hidden="true"
          />
          Priority: {PRIORITY_META[filters.priority].label}
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      )}

      {filters.assignee !== 'all' && (
        <button
          type="button"
          onClick={() => onSetAssignee('all')}
          aria-label={`Clear assignee filter: ${filters.assignee}`}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#d9d2ff] bg-brand-soft pl-2.5 pr-2 text-[11.5px] font-semibold text-brand-deep transition hover:bg-[#e7e2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          Assignee: {filters.assignee}
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      )}

      {filters.search.trim() && (
        <span className="inline-flex h-8 items-center rounded-full border border-[#d9d2ff] bg-brand-soft px-2.5 text-[11.5px] font-semibold text-brand-deep">
          Search: “{filters.search.trim()}”
        </span>
      )}

      <div className="ml-auto">
        <button
          type="button"
          onClick={onAddTask}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-brand px-3 text-[12.5px] font-semibold text-white shadow-[0_6px_16px_-8px_rgba(123,104,238,0.8)] transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Task
        </button>
      </div>
    </div>
  );
}

import {
  ASSIGNEES,
  TASK_PRIORITIES,
  TASK_STATUSES,
  type Task,
  type TaskPriority,
  type TaskStatus,
} from './task-types';

export { ASSIGNEES, TASK_PRIORITIES, TASK_STATUSES };
export type { Task, TaskPriority, TaskStatus };

export interface StatusMeta {
  label: string;
  pillClass: string;
  dotClass: string;
  textClass: string;
  softClass: string;
  chartColor: string;
}

export const STATUS_META: Record<TaskStatus, StatusMeta> = {
  backlog: {
    label: 'Open',
    pillClass: 'bg-[#ececec] text-[#4a4a4a]',
    dotClass: 'bg-[#9a9aa3]',
    textClass: 'text-[#646464]',
    softClass: 'bg-[#f4f4f5] text-[#646464]',
    chartColor: '#c9c9d1',
  },
  'in-progress': {
    label: 'In Progress',
    pillClass: 'bg-[#1090ff] text-white',
    dotClass: 'bg-[#1090ff]',
    textClass: 'text-[#0075d6]',
    softClass: 'bg-[#e6f4ff] text-[#0075d6]',
    chartColor: '#1090ff',
  },
  done: {
    label: 'Done',
    pillClass: 'bg-[#1ea672] text-white',
    dotClass: 'bg-[#1ea672]',
    textClass: 'text-[#157a53]',
    softClass: 'bg-[#e4f7ee] text-[#157a53]',
    chartColor: '#1ea672',
  },
};

export interface PriorityMeta {
  label: string;
  color: string;
  badgeClass: string;
}

export const PRIORITY_META: Record<TaskPriority, PriorityMeta> = {
  low: {
    label: 'Low',
    color: '#8f8f8f',
    badgeClass: 'bg-[#f1f1f1] text-[#646464]',
  },
  medium: {
    label: 'Normal',
    color: '#0091ff',
    badgeClass: 'bg-[#e6f4ff] text-[#0075d6]',
  },
  high: {
    label: 'High',
    color: '#fd9a46',
    badgeClass: 'bg-[#fff1e3] text-[#b8610f]',
  },
  urgent: {
    label: 'Urgent',
    color: '#e5484d',
    badgeClass: 'bg-[#ffefef] text-[#c62a2f]',
  },
};

export const PRIORITY_RANK: Record<TaskPriority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export const AVATAR_COLORS = [
  '#6647f0',
  '#0091ff',
  '#fa24ce',
  '#fd9a46',
  '#1ea672',
  '#fc6d7b',
  '#7b68ee',
  '#0ea5a4',
];

export function avatarInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  const letters = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '');
  return letters.join('') || '?';
}

export function avatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Parses YYYY-MM-DD as a local date (falls back to generic Date parsing). */
export function parseDateOnly(value: string | null | undefined): Date | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
  if (match) {
    const date = new Date(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3])
    );
    return Number.isNaN(date.getTime()) ? null : startOfDay(date);
  }
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : startOfDay(parsed);
}

export function daysUntilDue(
  dueDate: string | null | undefined,
  today: Date = new Date()
): number | null {
  const date = parseDateOnly(dueDate);
  if (!date) return null;
  const base = startOfDay(today);
  return Math.round((date.getTime() - base.getTime()) / 86_400_000);
}

export type DueTone = 'none' | 'normal' | 'soon' | 'today' | 'overdue';

export interface DueDateInfo {
  label: string;
  tone: DueTone;
}

export function formatDueDate(
  dueDate: string | null | undefined,
  today: Date = new Date()
): DueDateInfo {
  const date = parseDateOnly(dueDate);
  if (!date) return { label: '', tone: 'none' };

  const base = startOfDay(today);
  const diffDays = Math.round((date.getTime() - base.getTime()) / 86_400_000);

  let label = `${SHORT_MONTHS[date.getMonth()]} ${date.getDate()}`;
  if (date.getFullYear() !== base.getFullYear()) {
    label = `${label}, ${date.getFullYear()}`;
  }

  let tone: DueTone = 'normal';
  if (diffDays < 0) tone = 'overdue';
  else if (diffDays === 0) tone = 'today';
  else if (diffDays <= 3) tone = 'soon';

  return { label, tone };
}

export interface TaskFilters {
  search?: string;
  priority?: TaskPriority | '' | null;
  assignee?: string | null;
}

export function filterTasks<T extends Task>(tasks: T[], filters: TaskFilters): T[] {
  const search = (filters.search ?? '').trim().toLowerCase();
  const priority = filters.priority || null;
  const assignee =
    filters.assignee && filters.assignee.toLowerCase() !== 'all'
      ? filters.assignee
      : null;

  return tasks.filter((task) => {
    if (priority && task.priority !== priority) return false;
    if (assignee && task.assignee !== assignee) return false;
    if (search) {
      const haystack = `${task.title} ${task.description}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });
}

export type TaskSortKey = 'manual' | 'priority' | 'dueDate' | 'title';
export type SortDirection = 'asc' | 'desc';

export interface TaskSort {
  key: TaskSortKey;
  direction: SortDirection;
}

export function sortTasks<T extends Task>(tasks: T[], sort: TaskSort): T[] {
  const dir = sort.direction === 'desc' ? -1 : 1;
  const copy = tasks.slice();

  const byOrder = (a: T, b: T) =>
    a.order - b.order ||
    (a.createdAt ?? '').localeCompare(b.createdAt ?? '') ||
    a.id.localeCompare(b.id);

  switch (sort.key) {
    case 'priority':
      copy.sort(
        (a, b) =>
          (PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]) * dir ||
          byOrder(a, b)
      );
      break;
    case 'dueDate':
      copy.sort((a, b) => {
        const aDate = parseDateOnly(a.dueDate);
        const bDate = parseDateOnly(b.dueDate);
        if (!aDate && !bDate) return byOrder(a, b);
        if (!aDate) return 1;
        if (!bDate) return -1;
        return (
          (aDate.getTime() - bDate.getTime()) * dir || byOrder(a, b)
        );
      });
      break;
    case 'title':
      copy.sort(
        (a, b) =>
          a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }) * dir ||
          byOrder(a, b)
      );
      break;
    case 'manual':
    default:
      copy.sort(byOrder);
      break;
  }

  return copy;
}

export function groupTasksByStatus<T extends Task>(
  tasks: T[]
): Record<TaskStatus, T[]> {
  const groups: Record<TaskStatus, T[]> = {
    backlog: [],
    'in-progress': [],
    done: [],
  };
  for (const task of tasks) {
    if (groups[task.status]) groups[task.status].push(task);
  }
  return groups;
}

export interface TaskStats {
  total: number;
  open: number;
  inProgress: number;
  done: number;
  overdue: number;
  dueSoon: number;
  completionRate: number;
  byPriority: Record<TaskPriority, number>;
}

export function computeTaskStats(
  tasks: Task[],
  today: Date = new Date()
): TaskStats {
  const byPriority: Record<TaskPriority, number> = {
    low: 0,
    medium: 0,
    high: 0,
    urgent: 0,
  };

  let open = 0;
  let inProgress = 0;
  let done = 0;
  let overdue = 0;
  let dueSoon = 0;

  for (const task of tasks) {
    byPriority[task.priority] += 1;
    if (task.status === 'backlog') open += 1;
    if (task.status === 'in-progress') inProgress += 1;
    if (task.status === 'done') done += 1;

    if (task.status !== 'done') {
      const diff = daysUntilDue(task.dueDate, today);
      if (diff !== null) {
        if (diff < 0) overdue += 1;
        else if (diff <= 7) dueSoon += 1;
      }
    }
  }

  const total = tasks.length;
  return {
    total,
    open,
    inProgress,
    done,
    overdue,
    dueSoon,
    completionRate: total === 0 ? 0 : Math.round((done / total) * 100),
    byPriority,
  };
}

export function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const diff = now.getTime() - date.getTime();
  if (diff < 60_000) return 'just now';
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  if (diff < 7 * 86_400_000) return `${Math.floor(diff / 86_400_000)}d ago`;
  const label = `${SHORT_MONTHS[date.getMonth()]} ${date.getDate()}`;
  return date.getFullYear() === now.getFullYear()
    ? label
    : `${label}, ${date.getFullYear()}`;
}

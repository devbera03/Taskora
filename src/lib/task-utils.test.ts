import { describe, expect, it } from 'vitest';
import {
  AVATAR_COLORS,
  avatarColor,
  avatarInitials,
  computeTaskStats,
  filterTasks,
  formatDueDate,
  formatFileSize,
  formatRelativeTime,
  groupTasksByStatus,
  sortTasks,
  type Task,
} from './task-utils';

function makeTask(overrides: Partial<Task> & { id: string }): Task {
  return {
    title: 'Task',
    description: '',
    priority: 'medium',
    dueDate: null,
    status: 'backlog',
    order: 0,
    boardId: null,
    assignee: 'Dev Bera',
    ...overrides,
  };
}

describe('formatDueDate', () => {
  const today = new Date(2026, 0, 5); // Jan 5, 2026

  it('returns none for empty values', () => {
    expect(formatDueDate(null, today)).toEqual({ label: '', tone: 'none' });
    expect(formatDueDate('', today).tone).toBe('none');
  });

  it('formats same-year dates as short month + day', () => {
    expect(formatDueDate('2026-01-09', today)).toEqual({
      label: 'Jan 9',
      tone: 'normal',
    });
  });

  it('marks past dates overdue and today as today', () => {
    expect(formatDueDate('2026-01-04', today).tone).toBe('overdue');
    expect(formatDueDate('2026-01-05', today).tone).toBe('today');
  });

  it('marks dates within three days as soon', () => {
    expect(formatDueDate('2026-01-08', today).tone).toBe('soon');
    expect(formatDueDate('2026-01-09', today).tone).toBe('normal');
  });

  it('includes the year for other years', () => {
    expect(formatDueDate('2027-01-09', today).label).toBe('Jan 9, 2027');
  });

  it('does not crash on invalid dates', () => {
    const result = formatDueDate('not-a-date', today);
    expect(result.tone).toBe('none');
    expect(result.label).toBe('');
  });
});

describe('filterTasks', () => {
  const tasks = [
    makeTask({
      id: '1',
      title: 'Ship landing page',
      description: 'Finish hero section',
      priority: 'urgent',
      assignee: 'Maya Chen',
    }),
    makeTask({
      id: '2',
      title: 'Draft roadmap',
      description: 'Q1 goals',
      priority: 'medium',
      assignee: 'Alex Morgan',
    }),
    makeTask({
      id: '3',
      title: 'Read docs',
      description: 'Next.js caching',
      priority: 'low',
      assignee: 'Dev Bera',
    }),
  ];

  it('returns all tasks with empty filters', () => {
    expect(filterTasks(tasks, {})).toHaveLength(3);
  });

  it('searches title and description case-insensitively', () => {
    expect(filterTasks(tasks, { search: 'LANDING' }).map((t) => t.id)).toEqual(['1']);
    expect(filterTasks(tasks, { search: 'caching' }).map((t) => t.id)).toEqual(['3']);
    expect(filterTasks(tasks, { search: '  ' })).toHaveLength(3);
  });

  it('filters by priority and assignee', () => {
    expect(filterTasks(tasks, { priority: 'urgent' }).map((t) => t.id)).toEqual(['1']);
    expect(filterTasks(tasks, { assignee: 'Alex Morgan' }).map((t) => t.id)).toEqual(['2']);
    expect(filterTasks(tasks, { priority: 'low', assignee: 'Dev Bera' }).map((t) => t.id)).toEqual(['3']);
  });

  it('ignores "all" sentinel values and does not mutate input', () => {
    const copy = tasks.map((task) => task.id);
    expect(filterTasks(tasks, { priority: '', assignee: 'all' })).toHaveLength(3);
    expect(tasks.map((task) => task.id)).toEqual(copy);
  });
});

describe('sortTasks', () => {
  const tasks = [
    makeTask({ id: 'a', title: 'Beta', priority: 'low', dueDate: '2026-02-10', order: 2 }),
    makeTask({ id: 'b', title: 'Alpha', priority: 'urgent', dueDate: null, order: 0 }),
    makeTask({ id: 'c', title: 'Gamma', priority: 'high', dueDate: '2026-01-15', order: 1 }),
    makeTask({ id: 'd', title: 'Delta', priority: 'medium', dueDate: '2026-01-20', order: 1 }),
  ];

  it('sorts manually by order', () => {
    expect(sortTasks(tasks, { key: 'manual', direction: 'asc' }).map((t) => t.id)).toEqual([
      'b',
      'c',
      'd',
      'a',
    ]);
  });

  it('sorts by priority with urgent first', () => {
    expect(sortTasks(tasks, { key: 'priority', direction: 'asc' }).map((t) => t.id)).toEqual([
      'b',
      'c',
      'd',
      'a',
    ]);
    expect(sortTasks(tasks, { key: 'priority', direction: 'desc' }).map((t) => t.id)).toEqual([
      'a',
      'd',
      'c',
      'b',
    ]);
  });

  it('sorts by due date keeping undated tasks last', () => {
    expect(sortTasks(tasks, { key: 'dueDate', direction: 'asc' }).map((t) => t.id)).toEqual([
      'c',
      'd',
      'a',
      'b',
    ]);
    expect(sortTasks(tasks, { key: 'dueDate', direction: 'desc' }).map((t) => t.id)).toEqual([
      'a',
      'd',
      'c',
      'b',
    ]);
  });

  it('sorts by title and does not mutate the input', () => {
    const ids = tasks.map((t) => t.id);
    expect(sortTasks(tasks, { key: 'title', direction: 'asc' }).map((t) => t.id)).toEqual([
      'b',
      'a',
      'd',
      'c',
    ]);
    expect(tasks.map((t) => t.id)).toEqual(ids);
  });
});

describe('groupTasksByStatus', () => {
  it('creates all three groups and preserves incoming order', () => {
    const tasks = [
      makeTask({ id: '1', status: 'done' }),
      makeTask({ id: '2', status: 'backlog' }),
      makeTask({ id: '3', status: 'in-progress' }),
      makeTask({ id: '4', status: 'backlog' }),
    ];
    const grouped = groupTasksByStatus(tasks);
    expect(grouped.backlog.map((t) => t.id)).toEqual(['2', '4']);
    expect(grouped['in-progress'].map((t) => t.id)).toEqual(['3']);
    expect(grouped.done.map((t) => t.id)).toEqual(['1']);
  });
});

describe('computeTaskStats', () => {
  const today = new Date(2026, 0, 5);
  const tasks = [
    makeTask({ id: '1', status: 'backlog', priority: 'urgent', dueDate: '2026-01-01' }),
    makeTask({ id: '2', status: 'in-progress', priority: 'high', dueDate: '2026-01-07' }),
    makeTask({ id: '3', status: 'done', priority: 'low', dueDate: '2025-12-30' }),
    makeTask({ id: '4', status: 'backlog', priority: 'low', dueDate: null }),
  ];

  it('computes counts, overdue, due soon and completion rate', () => {
    const stats = computeTaskStats(tasks, today);
    expect(stats.total).toBe(4);
    expect(stats.open).toBe(2);
    expect(stats.inProgress).toBe(1);
    expect(stats.done).toBe(1);
    expect(stats.overdue).toBe(1);
    expect(stats.dueSoon).toBe(1);
    expect(stats.completionRate).toBe(25);
    expect(stats.byPriority).toEqual({ low: 2, medium: 0, high: 1, urgent: 1 });
  });

  it('handles an empty list', () => {
    expect(computeTaskStats([], today)).toMatchObject({
      total: 0,
      completionRate: 0,
      overdue: 0,
    });
  });
});

describe('avatar helpers', () => {
  it('builds up to two initials', () => {
    expect(avatarInitials('Dev Bera')).toBe('DB');
    expect(avatarInitials('maya chen')).toBe('MC');
    expect(avatarInitials('you')).toBe('Y');
    expect(avatarInitials('  ')).toBe('?');
  });

  it('returns deterministic colors from the palette', () => {
    expect(AVATAR_COLORS).toContain(avatarColor('Dev Bera'));
    expect(avatarColor('Dev Bera')).toBe(avatarColor('Dev Bera'));
  });
});

describe('formatFileSize & formatRelativeTime', () => {
  it('formats file sizes', () => {
    expect(formatFileSize(undefined)).toBe('0 KB');
    expect(formatFileSize(512)).toBe('512 B');
    expect(formatFileSize(2048)).toBe('2 KB');
    expect(formatFileSize(1572864)).toBe('1.5 MB');
  });

  it('formats relative times', () => {
    const now = new Date('2026-01-10T12:00:00Z');
    expect(formatRelativeTime('2026-01-10T11:59:40Z', now)).toBe('just now');
    expect(formatRelativeTime('2026-01-10T11:45:00Z', now)).toBe('15m ago');
    expect(formatRelativeTime('2026-01-10T09:00:00Z', now)).toBe('3h ago');
    expect(formatRelativeTime('2026-01-08T12:00:00Z', now)).toBe('2d ago');
  });
});

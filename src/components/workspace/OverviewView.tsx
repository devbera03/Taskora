'use client';

import { useMemo } from 'react';
import {
  CalendarClock,
  CircleAlert,
  CircleCheck,
  Clock,
  ListChecks,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  PRIORITY_META,
  STATUS_META,
  TASK_PRIORITIES,
  TASK_STATUSES,
  avatarColor,
  avatarInitials,
  computeTaskStats,
  daysUntilDue,
  formatDueDate,
  type Task,
} from '@/lib/task-utils';

interface OverviewViewProps {
  tasks: Task[];
  spaceName: string;
}

const PRIORITY_BAR_COLOR: Record<string, string> = {
  low: '#a7a7b0',
  medium: '#0091ff',
  high: '#fd9a46',
  urgent: '#e5484d',
};

export function OverviewView({ tasks, spaceName }: OverviewViewProps) {
  const today = useMemo(() => new Date(), []);
  const stats = useMemo(() => computeTaskStats(tasks, today), [tasks, today]);

  const workload = useMemo(() => {
    const counts = new Map<string, { total: number; active: number }>();
    for (const task of tasks) {
      const entry = counts.get(task.assignee) ?? { total: 0, active: 0 };
      entry.total += 1;
      if (task.status !== 'done') entry.active += 1;
      counts.set(task.assignee, entry);
    }
    return [...counts.entries()].sort((a, b) => b[1].total - a[1].total);
  }, [tasks]);

  const upcoming = useMemo(
    () =>
      tasks
        .filter((task) => task.status !== 'done' && task.dueDate)
        .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''))
        .slice(0, 5),
    [tasks]
  );

  const statCards = [
    {
      label: 'Total tasks',
      value: stats.total,
      icon: ListChecks,
      iconClass: 'bg-[#f0edff] text-[#6647f0]',
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      icon: Clock,
      iconClass: 'bg-[#e6f4ff] text-[#0075d6]',
    },
    {
      label: 'Completed',
      value: stats.done,
      icon: CircleCheck,
      iconClass: 'bg-[#e4f7ee] text-[#157a53]',
    },
    {
      label: 'Overdue',
      value: stats.overdue,
      icon: CircleAlert,
      iconClass: 'bg-[#ffefef] text-[#c62a2f]',
    },
  ];

  const statusCounts: Record<string, number> = {
    backlog: stats.open,
    'in-progress': stats.inProgress,
    done: stats.done,
  };

  const completionPct = stats.completionRate;

  return (
    <div className="space-y-4 p-4 sm:p-5">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-[18px] font-bold tracking-[-0.02em] text-ink">
            {spaceName} overview
          </h2>
          <p className="mt-0.5 text-[12.5px] text-muted-ink">
            A live snapshot of progress, priorities, and upcoming deadlines.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#e4f7ee] px-2.5 py-1 text-[11px] font-semibold text-[#157a53]">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          {completionPct}% complete
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-line bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-muted-ink">{card.label}</span>
              <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${card.iconClass}`}>
                <card.icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2 font-display text-[30px] font-extrabold leading-none tracking-[-0.04em] text-ink">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-4 sm:p-5" aria-label="Status breakdown">
          <div className="flex items-center justify-between">
            <h3 className="text-[13.5px] font-bold text-ink">Status breakdown</h3>
            <span className="text-[11px] text-faint">{stats.total} tasks</span>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#f0f0f2]">
            <div className="flex h-full">
              {TASK_STATUSES.map((status) => {
                const value = statusCounts[status];
                const width = stats.total === 0 ? 0 : (value / stats.total) * 100;
                if (value === 0) return null;
                return (
                  <span
                    key={status}
                    style={{ width: `${width}%`, backgroundColor: STATUS_META[status].chartColor }}
                    title={`${STATUS_META[status].label}: ${value}`}
                  />
                );
              })}
            </div>
          </div>
          <ul className="mt-4 space-y-2.5">
            {TASK_STATUSES.map((status) => {
              const value = statusCounts[status];
              const pct = stats.total === 0 ? 0 : Math.round((value / stats.total) * 100);
              return (
                <li key={status} className="flex items-center gap-3">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: STATUS_META[status].chartColor }}
                  />
                  <span className="w-[86px] shrink-0 text-[12.5px] font-medium text-body">
                    {STATUS_META[status].label}
                  </span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#f2f2f4]">
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: STATUS_META[status].chartColor,
                      }}
                    />
                  </span>
                  <span className="w-10 shrink-0 text-right text-[12px] font-semibold text-ink">
                    {value}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 rounded-xl bg-cloud px-3 py-2.5 text-[12px] text-muted-ink">
            <span className="font-semibold text-ink">{stats.dueSoon}</span> task
            {stats.dueSoon === 1 ? '' : 's'} due within the next 7 days.
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-4 sm:p-5" aria-label="Priority breakdown">
          <div className="flex items-center justify-between">
            <h3 className="text-[13.5px] font-bold text-ink">Priority mix</h3>
            <span className="text-[11px] text-faint">Active work first</span>
          </div>
          <ul className="mt-4 space-y-3.5">
            {[...TASK_PRIORITIES].reverse().map((priority) => {
              const value = stats.byPriority[priority];
              const pct = stats.total === 0 ? 0 : Math.round((value / stats.total) * 100);
              return (
                <li key={priority}>
                  <div className="mb-1.5 flex items-center justify-between text-[12px]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-body">
                      <span
                        className="h-2 w-2 rounded-sm"
                        style={{ backgroundColor: PRIORITY_META[priority].color }}
                      />
                      {PRIORITY_META[priority].label}
                    </span>
                    <span className="font-semibold text-muted-ink">
                      {value} · {pct}%
                    </span>
                  </div>
                  <span className="block h-1.5 overflow-hidden rounded-full bg-[#f2f2f4]">
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: PRIORITY_BAR_COLOR[priority],
                      }}
                    />
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-[#fff8ef] px-3 py-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#fff1e3] text-[#b8610f]">
              <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <p className="text-[12px] leading-snug text-[#7c4a12]">
              {stats.overdue > 0
                ? `${stats.overdue} overdue task${stats.overdue === 1 ? '' : 's'} need${stats.overdue === 1 ? 's' : ''} attention.`
                : 'No overdue work — deadlines are on track.'}
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-4 sm:p-5" aria-label="Work by assignee">
          <div className="flex items-center justify-between">
            <h3 className="text-[13.5px] font-bold text-ink">Work by assignee</h3>
            <Users className="h-4 w-4 text-faint" aria-hidden="true" />
          </div>
          {workload.length === 0 ? (
            <p className="mt-4 text-[12.5px] text-muted-ink">No assigned work in this view yet.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {workload.map(([person, counts]) => {
                const pct = stats.total === 0 ? 0 : Math.round((counts.total / stats.total) * 100);
                return (
                  <li key={person} className="flex items-center gap-3">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                      style={{ backgroundColor: avatarColor(person) }}
                      aria-hidden="true"
                    >
                      {avatarInitials(person)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-[12px]">
                        <span className="truncate font-medium text-body">{person}</span>
                        <span className="shrink-0 text-muted-ink">
                          {counts.active} active · {counts.total} total
                        </span>
                      </div>
                      <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-[#f2f2f4]">
                        <span
                          className="block h-full rounded-full bg-brand"
                          style={{ width: `${pct}%` }}
                        />
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-line bg-white p-4 sm:p-5" aria-label="Upcoming deadlines">
          <div className="flex items-center justify-between">
            <h3 className="text-[13.5px] font-bold text-ink">Upcoming deadlines</h3>
            <CalendarClock className="h-4 w-4 text-faint" aria-hidden="true" />
          </div>
          {upcoming.length === 0 ? (
            <p className="mt-4 text-[12.5px] text-muted-ink">Nothing scheduled yet. Add a due date to a task.</p>
          ) : (
            <ul className="mt-3 divide-y divide-[#f3f3f4]">
              {upcoming.map((task) => {
                const diff = daysUntilDue(task.dueDate, today) ?? 0;
                const info = formatDueDate(task.dueDate, today);
                const overdue = diff < 0;
                return (
                  <li key={task.id} className="flex items-center gap-3 py-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[11px] font-bold ${
                        overdue
                          ? 'bg-[#ffefef] text-[#c62a2f]'
                          : 'bg-[#f0edff] text-[#6647f0]'
                      }`}
                    >
                      {task.assignee
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12.5px] font-medium text-ink">{task.title}</p>
                      <p className="mt-0.5 text-[11.5px] text-muted-ink">{task.assignee}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold ${
                        overdue
                          ? 'bg-[#ffefef] text-[#c62a2f]'
                          : diff <= 3
                            ? 'bg-[#fff1e3] text-[#b8610f]'
                            : 'bg-cloud text-muted-ink'
                      }`}
                    >
                      {info.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

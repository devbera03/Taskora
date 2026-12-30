'use client';

import { useMemo, useState } from 'react';
import {
  ChevronDown,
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
import { Avatar, DueDate, PriorityBadge, StatusIcon, StatusPill } from './ui';

interface ListViewProps {
  tasks: Task[];
  onOpenTask: (taskId: string) => void;
  onUpdateTask: (taskId: string, patch: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
  onAddTask: (status: TaskStatus) => void;
}

export function ListView({
  tasks,
  onOpenTask,
  onUpdateTask,
  onDeleteTask,
  onAddTask,
}: ListViewProps) {
  const today = useMemo(() => new Date(), []);
  const [collapsed, setCollapsed] = useState<Partial<Record<TaskStatus, boolean>>>({});

  const grouped = useMemo(() => groupTasksByStatus(tasks), [tasks]);

  const toggleGroup = (status: TaskStatus) => {
    setCollapsed((current) => ({ ...current, [status]: !current[status] }));
  };

  const cycleStatus = (task: Task) => {
    const index = TASK_STATUSES.indexOf(task.status);
    const nextStatus = TASK_STATUSES[(index + 1) % TASK_STATUSES.length];
    onUpdateTask(task.id, { status: nextStatus });
  };

  return (
    <div>
      <div className="hidden items-center gap-2 border-b border-line px-4 py-2 text-[11px] font-medium text-faint md:grid md:grid-cols-[minmax(0,1fr)_118px_84px_96px_32px]">
        <span className="pl-8">Name</span>
        <span>Assignee</span>
        <span>Due date</span>
        <span>Priority</span>
        <span className="sr-only">Actions</span>
      </div>

      {TASK_STATUSES.map((status) => {
        const meta = STATUS_META[status];
        const groupTasks = grouped[status];
        const isCollapsed = Boolean(collapsed[status]);
        return (
          <section key={status} aria-label={`${meta.label} tasks`} className="border-b border-[#f1f1f1] last:border-b-0">
            <div className="flex items-center gap-2 px-4 pb-2 pt-4">
              <button
                type="button"
                onClick={() => toggleGroup(status)}
                aria-label={`${isCollapsed ? 'Expand' : 'Collapse'} ${meta.label} group`}
                aria-expanded={!isCollapsed}
                className="inline-flex h-5 w-5 items-center justify-center rounded text-faint transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${isCollapsed ? '-rotate-90' : ''}`}
                  aria-hidden="true"
                />
              </button>
              <StatusPill status={status} />
              <span className="rounded-md bg-cloud px-1.5 py-0.5 text-[11px] font-semibold text-muted-ink">
                {groupTasks.length}
              </span>
              <button
                type="button"
                onClick={() => onAddTask(status)}
                aria-label={`Add task to ${meta.label}`}
                title={`Add task to ${meta.label}`}
                className="ml-auto inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted-ink transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {!isCollapsed && (
              <div>
                {groupTasks.length === 0 ? (
                  <div className="px-4 pb-3">
                    <button
                      type="button"
                      onClick={() => onAddTask(status)}
                      aria-label={`Add first task to ${meta.label}`}
                      className="flex w-full items-center gap-2 rounded-xl border border-dashed border-line px-3 py-2.5 text-left text-[12px] font-medium text-muted-ink transition hover:border-brand/40 hover:bg-brand-soft/40 hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add a task to {meta.label}
                    </button>
                  </div>
                ) : (
                  groupTasks.map((task) => {
                    const comments = task.commentCount ?? 0;
                    const attachments = task.attachmentCount ?? 0;
                    return (
                      <div
                        key={task.id}
                        className="border-t border-[#f5f5f5] transition hover:bg-[#fbfbfc]"
                      >
                        <div className="grid grid-cols-[minmax(0,1fr)_32px] items-center gap-2 px-4 py-2.5 md:grid-cols-[minmax(0,1fr)_118px_84px_96px_32px]">
                          <div className="flex min-w-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => cycleStatus(task)}
                              aria-label={`Change status for ${task.title} (currently ${meta.label})`}
                              title="Click to change status"
                              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                            >
                              <StatusIcon status={task.status} className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenTask(task.id)}
                              className="min-w-0 truncate text-left text-[13.5px] font-medium text-ink transition hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 rounded-sm"
                            >
                              {task.title}
                            </button>
                            {(comments > 0 || attachments > 0) && (
                              <span className="ml-1 inline-flex shrink-0 items-center gap-1.5 text-[11px] text-faint">
                                {comments > 0 && (
                                  <span className="inline-flex items-center gap-0.5" title={`${comments} comments`}>
                                    <MessageSquare className="h-3 w-3" aria-hidden="true" />
                                    {comments}
                                  </span>
                                )}
                                {attachments > 0 && (
                                  <span className="inline-flex items-center gap-0.5" title={`${attachments} attachments`}>
                                    <Paperclip className="h-3 w-3" aria-hidden="true" />
                                    {attachments}
                                  </span>
                                )}
                              </span>
                            )}
                          </div>

                          <div className="hidden min-w-0 items-center gap-2 md:flex">
                            <Avatar name={task.assignee} size="sm" />
                            <span className="truncate text-[12px] text-muted-ink">
                              {task.assignee.split(' ')[0]}
                            </span>
                          </div>
                          <div className="hidden md:block">
                            <DueDate dueDate={task.dueDate} today={today} />
                          </div>
                          <div className="hidden md:block">
                            <PriorityBadge priority={task.priority} />
                          </div>
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => onDeleteTask(task.id)}
                              aria-label={`Delete ${task.title}`}
                              title="Delete task"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-faint transition hover:bg-[#ffefef] hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 pb-2.5 pl-[46px] md:hidden">
                          <span className="inline-flex items-center gap-1.5">
                            <Avatar name={task.assignee} size="xs" />
                            <span className="text-[11px] text-muted-ink">
                              {task.assignee.split(' ')[0]}
                            </span>
                          </span>
                          <DueDate dueDate={task.dueDate} today={today} />
                          <PriorityBadge priority={task.priority} />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

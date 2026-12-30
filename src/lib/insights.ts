import type { Task } from './task-types';
import {
  PRIORITY_RANK,
  computeTaskStats,
  daysUntilDue,
  formatDueDate,
} from './task-utils';

export const BRAIN_SUGGESTIONS = [
  'Summarize my tasks',
  "What's due soon?",
  'What is in progress?',
  'What should I focus on?',
];

function dueSuffix(task: Task, today: Date): string {
  const info = formatDueDate(task.dueDate, today);
  if (info.tone === 'none') return '';
  return ` — due ${info.label}${info.tone === 'overdue' ? ' (overdue)' : ''}`;
}

/**
 * Deterministic, local "Brain" workspace helper. Answers common questions
 * from the task list without any network call.
 */
export function buildBrainReply(
  question: string,
  tasks: Task[],
  today: Date = new Date()
): string {
  const q = question.trim().toLowerCase();

  // Due soon / overdue
  if (/(due|soon|overdue|deadline|upcoming)/.test(q)) {
    const activeWithDue = tasks.filter(
      (task) => task.status !== 'done' && task.dueDate
    );
    const overdue = activeWithDue
      .filter((task) => {
        const diff = daysUntilDue(task.dueDate, today);
        return diff !== null && diff < 0;
      })
      .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''));
    const upcoming = activeWithDue
      .filter((task) => {
        const diff = daysUntilDue(task.dueDate, today);
        return diff !== null && diff >= 0 && diff <= 7;
      })
      .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''));

    if (overdue.length === 0 && upcoming.length === 0) {
      return "Nothing is due in the next 7 days — you're all caught up on deadlines.";
    }

    const lines: string[] = [];
    if (overdue.length > 0) {
      lines.push(`Overdue (${overdue.length}):`);
      for (const task of overdue.slice(0, 5)) {
        lines.push(`• ${task.title}${dueSuffix(task, today)}`);
      }
    }
    if (upcoming.length > 0) {
      lines.push(`Coming up in the next 7 days (${upcoming.length}):`);
      for (const task of upcoming.slice(0, 5)) {
        lines.push(
          `• ${task.title}${dueSuffix(task, today)} · ${task.assignee}`
        );
      }
    }
    return lines.join('\n');
  }

  // In progress
  if (/(progress|doing|working|active)/.test(q)) {
    const inProgress = tasks.filter((task) => task.status === 'in-progress');
    if (inProgress.length === 0) {
      return 'No tasks are in progress right now. Pick something from Open to get moving.';
    }
    const lines = [`In progress (${inProgress.length}):`];
    for (const task of inProgress.slice(0, 6)) {
      lines.push(
        `• ${task.title}${dueSuffix(task, today)} · ${task.assignee}`
      );
    }
    return lines.join('\n');
  }

  // Focus / priorities
  if (/(focus|urgent|priority|priorit|next)/.test(q)) {
    const candidates = tasks
      .filter((task) => task.status !== 'done')
      .sort((a, b) => {
        const rank = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
        if (rank !== 0) return rank;
        const aDue = a.dueDate ?? '9999-12-31';
        const bDue = b.dueDate ?? '9999-12-31';
        return aDue.localeCompare(bDue) || a.order - b.order;
      });

    if (candidates.length === 0) {
      return 'Everything is done — nice work! Add a new task when you are ready for the next thing.';
    }

    const lines = ['Focus on these next:'];
    for (const task of candidates.slice(0, 4)) {
      lines.push(
        `• [${task.priority}] ${task.title}${dueSuffix(task, today)}`
      );
    }
    return lines.join('\n');
  }

  // Completed
  if (/(complete|completed|finish|finished|done)/.test(q)) {
    const done = tasks.filter((task) => task.status === 'done');
    if (done.length === 0) return 'No tasks are completed yet.';
    const lines = [`${done.length} completed:`];
    for (const task of done.slice(0, 5)) {
      lines.push(`• ${task.title} · ${task.assignee}`);
    }
    return lines.join('\n');
  }

  // Summary
  if (/(summar|overview|snapshot|how many|status|report)/.test(q)) {
    if (tasks.length === 0) {
      return "No tasks yet in this space. Add a task and I'll start tracking progress for you.";
    }
    const stats = computeTaskStats(tasks, today);
    return [
      "Here's your workspace snapshot:",
      `• ${stats.total} tasks total — ${stats.open} open, ${stats.inProgress} in progress, ${stats.done} done`,
      `• ${stats.overdue} overdue · ${stats.dueSoon} due in the next 7 days`,
      `• Completion: ${stats.completionRate}%`,
    ].join('\n');
  }

  // Greeting
  if (/^(hi|hello|hey)\b/.test(q)) {
    return "Hi! I'm Brain — your Taskora workspace helper. I can summarize your work, find what's due soon, or tell you what to focus on. Try \"Summarize my tasks\".";
  }

  // Fallback
  return [
    'I can help with the work in this space. Try one of these:',
    ...BRAIN_SUGGESTIONS.map((suggestion) => `• ${suggestion}`),
  ].join('\n');
}

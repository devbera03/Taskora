import { describe, expect, it } from 'vitest';
import { BRAIN_SUGGESTIONS, buildBrainReply } from './insights';
import type { Task } from './task-types';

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

const today = new Date(2026, 0, 5); // Jan 5, 2026

const tasks: Task[] = [
  makeTask({
    id: '1',
    title: 'Ship landing page',
    status: 'in-progress',
    priority: 'urgent',
    dueDate: '2026-01-02',
  }),
  makeTask({
    id: '2',
    title: 'Write launch announcement',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-01-07',
  }),
  makeTask({
    id: '3',
    title: 'Draft roadmap',
    status: 'backlog',
    priority: 'low',
    dueDate: '2026-01-20',
  }),
  makeTask({
    id: '4',
    title: 'Set up workspace',
    status: 'done',
    priority: 'medium',
    dueDate: '2025-12-28',
  }),
];

describe('BRAIN_SUGGESTIONS', () => {
  it('exposes four starter prompts', () => {
    expect(BRAIN_SUGGESTIONS).toHaveLength(4);
  });
});

describe('buildBrainReply', () => {
  it('summarizes the workspace', () => {
    const reply = buildBrainReply('Summarize my tasks', tasks, today);
    expect(reply).toContain('4 tasks total');
    expect(reply).toContain('2 in progress');
    expect(reply).toContain('1 done');
    expect(reply).toContain('Completion: 25%');
    expect(reply).toContain('1 overdue');
  });

  it('lists overdue and upcoming work for due questions', () => {
    const reply = buildBrainReply("What's due soon?", tasks, today);
    expect(reply).toContain('Ship landing page');
    expect(reply).toContain('Write launch announcement');
    expect(reply).not.toContain('Draft roadmap');
    expect(reply).not.toContain('Set up workspace');
    expect(reply.toLowerCase()).toContain('overdue');
  });

  it('lists in-progress tasks', () => {
    const reply = buildBrainReply('What is in progress?', tasks, today);
    expect(reply).toContain('In progress (2)');
    expect(reply).toContain('Ship landing page');
    expect(reply).toContain('Write launch announcement');
    expect(reply).not.toContain('Draft roadmap');
  });

  it('handles no in-progress tasks', () => {
    const reply = buildBrainReply(
      'What is in progress?',
      tasks.filter((task) => task.status !== 'in-progress'),
      today
    );
    expect(reply).toContain('No tasks are in progress');
  });

  it('suggests focus work ordered by priority', () => {
    const reply = buildBrainReply('What should I focus on?', tasks, today);
    expect(reply).toContain('Focus on these next');
    expect(reply.indexOf('Ship landing page')).toBeLessThan(
      reply.indexOf('Write launch announcement')
    );
    expect(reply.indexOf('Write launch announcement')).toBeLessThan(
      reply.indexOf('Draft roadmap')
    );
    expect(reply).not.toContain('Set up workspace');
  });

  it('reports completed tasks', () => {
    const reply = buildBrainReply('Show completed tasks', tasks, today);
    expect(reply).toContain('1 completed');
    expect(reply).toContain('Set up workspace');
  });

  it('greets and explains what it can do', () => {
    const reply = buildBrainReply('hello', tasks, today);
    expect(reply.toLowerCase()).toContain('hi');
    expect(reply).toContain('Summarize my tasks');
  });

  it('falls back to capabilities for unknown questions', () => {
    const reply = buildBrainReply('Tell me a joke', tasks, today);
    expect(reply).toContain('Summarize my tasks');
    expect(reply.length).toBeGreaterThan(20);
  });

  it('handles an empty workspace', () => {
    const reply = buildBrainReply('Summarize my tasks', [], today);
    expect(reply).toContain('No tasks yet');
  });
});

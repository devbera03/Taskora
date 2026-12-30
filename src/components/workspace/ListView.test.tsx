import { describe, it, expect, vi, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ListView } from './ListView';
import type { Task } from '@/lib/task-types';

afterEach(cleanup);

const tasks: Task[] = [
  {
    id: 't1',
    title: 'Open task',
    description: '',
    priority: 'high',
    dueDate: null,
    status: 'backlog',
    order: 0,
    boardId: null,
    assignee: 'Dev Bera',
    commentCount: 2,
  },
  {
    id: 't2',
    title: 'Active task',
    description: '',
    priority: 'urgent',
    dueDate: '2030-01-01',
    status: 'in-progress',
    order: 0,
    boardId: null,
    assignee: 'Maya Chen',
  },
  {
    id: 't3',
    title: 'Done task',
    description: '',
    priority: 'low',
    dueDate: null,
    status: 'done',
    order: 0,
    boardId: null,
    assignee: 'Priya Shah',
  },
];

function renderList(overrides: Partial<Parameters<typeof ListView>[0]> = {}) {
  const props = {
    tasks,
    onOpenTask: vi.fn(),
    onUpdateTask: vi.fn(),
    onDeleteTask: vi.fn(),
    onAddTask: vi.fn(),
    ...overrides,
  };
  render(<ListView {...props} />);
  return props;
}

describe('ListView', () => {
  it('groups tasks by status and renders each visible task', () => {
    renderList();
    expect(screen.getByRole('region', { name: 'Open tasks' })).toBeTruthy();
    expect(screen.getByRole('region', { name: 'In Progress tasks' })).toBeTruthy();
    expect(screen.getByRole('region', { name: 'Done tasks' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Open task' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Active task' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Done task' })).toBeTruthy();
  });

  it('opens a task when its title is clicked', async () => {
    const user = userEvent.setup();
    const props = renderList();
    await user.click(screen.getByRole('button', { name: 'Active task' }));
    expect(props.onOpenTask).toHaveBeenCalledWith('t2');
  });

  it('cycles a task status forward', async () => {
    const user = userEvent.setup();
    const props = renderList();
    await user.click(
      screen.getByRole('button', {
        name: 'Change status for Open task (currently Open)',
      })
    );
    expect(props.onUpdateTask).toHaveBeenCalledWith('t1', {
      status: 'in-progress',
    });
  });

  it('deletes a task and adds a task in a group', async () => {
    const user = userEvent.setup();
    const props = renderList();
    await user.click(screen.getByRole('button', { name: 'Delete Open task' }));
    expect(props.onDeleteTask).toHaveBeenCalledWith('t1');
    await user.click(
      screen.getByRole('button', { name: 'Add task to In Progress' })
    );
    expect(props.onAddTask).toHaveBeenCalledWith('in-progress');
  });

  it('collapses and expands a status group', async () => {
    const user = userEvent.setup();
    renderList();
    await user.click(
      screen.getByRole('button', { name: 'Collapse Open group' })
    );
    expect(screen.queryByRole('button', { name: 'Open task' })).toBeNull();
    await user.click(
      screen.getByRole('button', { name: 'Expand Open group' })
    );
    expect(screen.getByRole('button', { name: 'Open task' })).toBeTruthy();
  });
});

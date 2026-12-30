import { NextRequest, NextResponse } from 'next/server';
import {
  ASSIGNEES,
  deleteTask,
  getBoard,
  getTask,
  updateTask,
  TASK_PRIORITIES,
  TASK_STATUSES,
  type TaskPriority,
  type TaskStatus,
  type UpdateTaskInput,
} from '@/lib/store';
import { sanitizeText } from '@/lib/sanitize';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const task = getTask(id);
  if (!task) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  return NextResponse.json(task);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (!getTask(id)) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const patch: UpdateTaskInput = {};

  if (body.title !== undefined) {
    const title = sanitizeText(body.title);
    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }
    patch.title = title;
  }

  if (body.description !== undefined) {
    patch.description = sanitizeText(body.description);
  }

  if (body.assignee !== undefined) {
    const assignee = sanitizeText(body.assignee).slice(0, 80);
    if (!assignee) {
      return NextResponse.json(
        { error: 'Assignee is required' },
        { status: 400 }
      );
    }
    if (!(ASSIGNEES as readonly string[]).includes(assignee)) {
      return NextResponse.json({ error: 'Invalid assignee' }, { status: 400 });
    }
    patch.assignee = assignee;
  }

  if (body.priority !== undefined) {
    if (!TASK_PRIORITIES.includes(body.priority as TaskPriority)) {
      return NextResponse.json({ error: 'Invalid priority' }, { status: 400 });
    }
    patch.priority = body.priority as TaskPriority;
  }

  if (body.status !== undefined) {
    if (!TASK_STATUSES.includes(body.status as TaskStatus)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }
    patch.status = body.status as TaskStatus;
  }

  if (body.dueDate !== undefined) {
    patch.dueDate =
      typeof body.dueDate === 'string' && body.dueDate.trim() !== ''
        ? body.dueDate
        : null;
  }

  if (body.order !== undefined) {
    if (typeof body.order !== 'number' || !Number.isFinite(body.order)) {
      return NextResponse.json({ error: 'Invalid order' }, { status: 400 });
    }
    patch.order = body.order;
  }

  if (body.boardId !== undefined) {
    if (body.boardId === null || body.boardId === '') {
      patch.boardId = null;
    } else if (typeof body.boardId === 'string' && getBoard(body.boardId)) {
      patch.boardId = body.boardId;
    } else {
      return NextResponse.json({ error: 'Board not found' }, { status: 400 });
    }
  }

  const updated = updateTask(id, patch);
  if (!updated) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  return NextResponse.json(updated);
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const deleted = deleteTask(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}

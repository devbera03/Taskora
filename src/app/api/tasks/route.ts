import { NextRequest, NextResponse } from 'next/server';
import {
  ASSIGNEES,
  createTask,
  getBoard,
  listTasks,
  TASK_PRIORITIES,
  TASK_STATUSES,
  type TaskPriority,
  type TaskStatus,
} from '@/lib/store';
import { sanitizeText } from '@/lib/sanitize';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const priorityParam = searchParams.get('priority');
  const priority = TASK_PRIORITIES.includes(priorityParam as TaskPriority)
    ? (priorityParam as TaskPriority)
    : null;

  const statusParam = searchParams.get('status');
  const status = TASK_STATUSES.includes(statusParam as TaskStatus)
    ? (statusParam as TaskStatus)
    : null;

  const boardId = searchParams.get('boardId') || null;
  const page = Number.parseInt(searchParams.get('page') || '1', 10);
  const limit = Number.parseInt(searchParams.get('limit') || '20', 10);

  const result = listTasks({
    boardId,
    priority,
    status,
    page: Number.isFinite(page) ? page : 1,
    limit: Number.isFinite(limit) ? limit : 20,
  });

  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const title = sanitizeText(body.title);
  if (!title) {
    return NextResponse.json({ error: 'Title is required' }, { status: 400 });
  }

  const description = sanitizeText(body.description);

  let assignee: string | undefined;
  if (body.assignee !== undefined && body.assignee !== null) {
    if (typeof body.assignee !== 'string') {
      return NextResponse.json({ error: 'Invalid assignee' }, { status: 400 });
    }
    const cleaned = sanitizeText(body.assignee);
    if (cleaned) {
      if (!(ASSIGNEES as readonly string[]).includes(cleaned)) {
        return NextResponse.json(
          { error: 'Invalid assignee' },
          { status: 400 }
        );
      }
      assignee = cleaned;
    }
  }

  let priority: TaskPriority = 'low';
  if (body.priority !== undefined && body.priority !== null) {
    if (
      typeof body.priority !== 'string' ||
      !TASK_PRIORITIES.includes(body.priority as TaskPriority)
    ) {
      return NextResponse.json({ error: 'Invalid priority' }, { status: 400 });
    }
    priority = body.priority as TaskPriority;
  }

  let status: TaskStatus = 'backlog';
  if (body.status !== undefined && body.status !== null) {
    if (
      typeof body.status !== 'string' ||
      !TASK_STATUSES.includes(body.status as TaskStatus)
    ) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }
    status = body.status as TaskStatus;
  }

  const dueDate =
    typeof body.dueDate === 'string' && body.dueDate.trim() !== ''
      ? body.dueDate
      : null;

  let boardId: string | null = null;
  if (typeof body.boardId === 'string' && body.boardId !== '') {
    if (!getBoard(body.boardId)) {
      return NextResponse.json({ error: 'Board not found' }, { status: 400 });
    }
    boardId = body.boardId;
  }

  const task = createTask({
    title,
    description,
    priority,
    dueDate,
    status,
    boardId,
    assignee,
  });

  return NextResponse.json(task, { status: 201 });
}

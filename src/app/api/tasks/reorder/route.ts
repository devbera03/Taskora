import { NextRequest, NextResponse } from 'next/server';
import { reorderTasks, TASK_STATUSES, type TaskStatus } from '@/lib/store';

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const columnsInput = body.columns;
  if (!columnsInput || typeof columnsInput !== 'object') {
    return NextResponse.json(
      { error: 'columns is required' },
      { status: 400 }
    );
  }

  const columns: Partial<Record<TaskStatus, string[]>> = {};
  const raw = columnsInput as Record<string, unknown>;

  for (const status of TASK_STATUSES) {
    const list = raw[status];
    if (list === undefined) continue;
    if (!Array.isArray(list) || list.some((id) => typeof id !== 'string')) {
      return NextResponse.json(
        { error: `Invalid column for status ${status}` },
        { status: 400 }
      );
    }
    columns[status] = list as string[];
  }

  const tasks = reorderTasks(columns);
  return NextResponse.json({ success: true, tasks });
}

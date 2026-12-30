import { NextRequest, NextResponse } from 'next/server';
import { addComment, getTask, listComments } from '@/lib/store';
import { sanitizeText } from '@/lib/sanitize';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (!getTask(id)) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  return NextResponse.json(listComments(id));
}

export async function POST(request: NextRequest, context: RouteContext) {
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

  const text = sanitizeText(body.text);
  if (!text) {
    return NextResponse.json(
      { error: 'Comment text is required' },
      { status: 400 }
    );
  }

  const comment = addComment(id, text);
  return NextResponse.json(comment, { status: 201 });
}

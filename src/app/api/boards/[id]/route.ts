import { NextRequest, NextResponse } from 'next/server';
import { deleteBoard, getBoard, updateBoard } from '@/lib/store';
import { sanitizeText } from '@/lib/sanitize';

const COLOR_PATTERN = /^#[0-9a-fA-F]{3,8}$/;

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (!getBoard(id)) {
    return NextResponse.json({ error: 'Board not found' }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const patch: { name?: string; color?: string } = {};

  if (body.name !== undefined) {
    const name = sanitizeText(body.name);
    if (!name) {
      return NextResponse.json(
        { error: 'Board name is required' },
        { status: 400 }
      );
    }
    patch.name = name;
  }

  if (body.color !== undefined) {
    if (typeof body.color !== 'string' || !COLOR_PATTERN.test(body.color)) {
      return NextResponse.json({ error: 'Invalid color' }, { status: 400 });
    }
    patch.color = body.color;
  }

  const board = updateBoard(id, patch);
  return NextResponse.json(board);
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const deleted = deleteBoard(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Board not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}

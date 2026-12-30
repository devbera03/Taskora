import { NextRequest, NextResponse } from 'next/server';
import { createBoard, listBoards } from '@/lib/store';
import { sanitizeText } from '@/lib/sanitize';

const COLOR_PATTERN = /^#[0-9a-fA-F]{3,8}$/;

export async function GET() {
  return NextResponse.json({ boards: listBoards() });
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const name = sanitizeText(body.name);
  if (!name) {
    return NextResponse.json(
      { error: 'Board name is required' },
      { status: 400 }
    );
  }

  const colorRaw = typeof body.color === 'string' ? body.color : '';
  const color = COLOR_PATTERN.test(colorRaw) ? colorRaw : '#7b68ee';

  const board = createBoard({ name, color });
  return NextResponse.json(board, { status: 201 });
}

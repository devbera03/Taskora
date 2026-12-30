import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { addAttachment, getTask, listAttachments, UPLOAD_DIR } from '@/lib/store';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (!getTask(id)) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  return NextResponse.json(listAttachments(id));
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (!getTask(id)) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }

  const declaredLength = Number(request.headers.get('content-length') ?? '');
  if (
    Number.isFinite(declaredLength) &&
    declaredLength > MAX_FILE_SIZE + 128 * 1024
  ) {
    return NextResponse.json(
      { error: 'File exceeds the 10MB limit' },
      { status: 413 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: 'Failed to parse form data' },
      { status: 400 }
    );
  }

  const file = formData.get('file');
  if (!file || typeof file === 'string') {
    return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: 'File exceeds the 10MB limit' },
      { status: 413 }
    );
  }

  const originalName = file.name || 'file';
  const safeName = originalName.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storedName = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}-${safeName}`;

  try {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(path.join(UPLOAD_DIR, storedName), buffer);
  } catch {
    return NextResponse.json(
      { error: 'Failed to store file' },
      { status: 500 }
    );
  }

  const attachment = addAttachment({
    taskId: id,
    name: originalName,
    storedName,
    size: file.size,
  });

  return NextResponse.json(attachment, { status: 201 });
}

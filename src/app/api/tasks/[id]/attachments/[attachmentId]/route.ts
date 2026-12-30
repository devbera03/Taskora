import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getAttachment, getTask, UPLOAD_DIR } from '@/lib/store';

interface RouteContext {
  params: Promise<{ id: string; attachmentId: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id, attachmentId } = await context.params;
  if (!getTask(id)) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }

  const attachment = getAttachment(id, attachmentId);
  if (!attachment?.storedName) {
    return NextResponse.json(
      { error: 'Attachment not found' },
      { status: 404 }
    );
  }

  const storedName = path.basename(attachment.storedName);
  const filePath = path.join(UPLOAD_DIR, storedName);
  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }

  const data = await fs.promises.readFile(filePath);
  return new NextResponse(new Uint8Array(data), {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(attachment.name)}`,
      'Content-Length': String(data.byteLength),
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

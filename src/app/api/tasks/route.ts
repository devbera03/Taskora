import { NextApiRequest, NextApiResponse } from 'next';
import dompurify from 'dompurify';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Parse JSON body manually
  let body: { title?: string; description?: string; priority?: string; dueDate?: string };
  try {
    body = JSON.parse(req.body || '{}');
  } catch (e) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  const { title, description, priority, dueDate } = body;

  // Server-side HTML sanitization with dompurify
  const sanitizedDescription = dompurify.sanitize(description || '', {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  });

  // Create task with sanitized description
  const task = {
    title,
    description: sanitizedDescription,
    priority: priority || 'low',
    dueDate: dueDate || undefined,
    status: 'backlog',
    order: 0, // will be recalculated by server
  };

  // In a real app, this would be: prisma.task.create({ data: task });
  // For now, return the created task
  return res.status(200).json({
    id: 1,
    title,
    description: sanitizedDescription,
    priority: task.priority,
    dueDate: task.dueDate,
    status: task.status,
    order: task.order,
  });
}
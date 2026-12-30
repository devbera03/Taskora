import { NextApiRequest, NextApiResponse } from 'next';
import dompurify from 'dompurify';

export const config = {
  api: {
    bodyParser: false,
  },
};

interface Comment {
  id: string;
  text: string;
  createdAt: string;
  user: string;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const method = req.method;

  // POST - add a comment to a task
  if (method === 'POST') {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    // Parse JSON body manually
    let body: { text?: string };
    try {
      body = JSON.parse(req.body || '{}');
    } catch (e) {
      return res.status(400).json({ error: 'Invalid JSON' });
    }

    const { text } = body;

    // Validate required field
    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: 'Comment text is required' });
    }

    // Server-side HTML sanitization - simple text, no HTML allowed
    const sanitizedText = dompurify.sanitize(text, {
      ALLOWED_TAGS: [],
      ALLOWED_ATTR: [],
    });

    const newComment: Comment = {
      id: Date.now().toString(),
      text: sanitizedText,
      createdAt: new Date().toISOString(),
      user: 'you', // In real app, get from auth/session
    };

    // In a real app, this would be: prisma.comment.create({ data: newComment });
    // For now, return the created comment
    return res.status(200).json(newComment);
  }

  // Method not allowed
  return res.status(405).json({ error: 'Method not allowed' });
}
import { NextApiRequest, NextApiResponse } from 'next';
import dompurify from 'dompurify';

export const config = {
  api: {
    bodyParser: false,
  },
};

interface Board {
  id: string;
  name: string;
  color: string;
  order: number;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const method = req.method;

  // GET - fetch all boards
  if (method === 'GET') {
    const baseUrl = req.headers?.origin || 'http://localhost:3000';
    const url = new URL(req.url || '/', baseUrl);

    // Simulate database query - in real app, this would be Prisma/supabase/etc.
    // For now, return mock boards
    const mockBoards: Board[] = [
      { id: '1', name: 'Personal', color: '#3b82f6', order: 0 },
      { id: '2', name: 'Work', color: '#10b981', order: 1 },
      { id: '3', name: 'Study', color: '#f59e0b', order: 2 },
    ];

    return res.status(200).json({
      boards: mockBoards,
    });
  }

  // POST - create a new board
  if (method === 'POST') {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    // Parse JSON body manually
    let body: { name?: string; color?: string };
    try {
      body = JSON.parse(req.body || '{}');
    } catch (e) {
      return res.status(400).json({ error: 'Invalid JSON' });
    }

    const { name, color } = body;

    // Validate required field
    if (!name) {
      return res.status(400).json({ error: 'Board name is required' });
    }

    const newBoard: Board = {
      id: Date.now().toString(),
      name: name,
      color: color || '#3b82f6',
      order: 0, // will be recalculated
    };

    // In a real app, this would be: prisma.board.create({ data: newBoard });
    // For now, return the created board
    return res.status(200).json(newBoard);
  }

  // Method not allowed
  return res.status(405).json({ error: 'Method not allowed' });
}
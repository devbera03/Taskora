import { NextApiRequest, NextApiResponse } from 'next';
import dompurify from 'dompurify';

export const config = {
  api: {
    bodyParser: false,
  },
};

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string | null;
  status: 'backlog' | 'in-progress' | 'done';
  order: number;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const method = req.method;

  // GET - fetch tasks with pagination and priority filter
  if (method === 'GET') {
    const baseUrl = req.headers?.origin || 'http://localhost:3000';
    const url = new URL(req.url || '/', baseUrl);
    const priority = url.searchParams.get('priority') as 'low' | 'medium' | 'high' | 'urgent' | null;
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const limit = parseInt(url.searchParams.get('limit') || '20', 10);

    // Simulate database query - in real app, this would be Prisma/supabase/etc.
    // For now, return mock tasks
    const mockTasks: Task[] = [
      { id: '1', title: 'Setup project', description: 'Setup Next.js taskora', priority: 'high', dueDate: null, status: 'backlog', order: 0 },
      { id: '2', title: 'Create task form', description: 'Create task creation form', priority: 'medium', dueDate: null, status: 'in-progress', order: 1 },
      { id: '3', title: 'Implement filtering', description: 'Add priority filtering to task list', priority: 'low', dueDate: null, status: 'backlog', order: 2 },
      { id: '4', title: 'Build kanban board', description: 'Implement drag-and-drop kanban board', priority: 'urgent', dueDate: null, status: 'done', order: 3 },
      { id: '5', title: 'Add task comments', description: 'Add comment functionality to tasks', priority: 'medium', dueDate: null, status: 'backlog', order: 4 },
    ];

    // Apply priority filter if specified
    let filteredTasks = mockTasks;
    if (priority) {
      filteredTasks = filteredTasks.filter(t => t.priority === priority);
    }

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const paginatedTasks = filteredTasks.slice(startIndex, startIndex + limit);

    return res.status(200).json({
      tasks: paginatedTasks,
      total: filteredTasks.length,
      page,
      totalPages: Math.ceil(filteredTasks.length / limit),
    });
  }

  // POST - create a new task
  if (method === 'POST') {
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
    const taskTitle = title || 'Untitled Task';
    const task: Task = {
      id: Date.now().toString(),
      title: taskTitle,
      description: sanitizedDescription,
      priority: (priority || 'low') as 'low' | 'medium' | 'high' | 'urgent',
      dueDate: dueDate ? dueDate : null,
      status: 'backlog',
      order: 0, // will be recalculated by server
    };

    // In a real app, this would be: prisma.task.create({ data: task });
    // For now, return the created task
    return res.status(200).json({
      id: Date.now().toString(),
      title,
      description: sanitizedDescription,
      priority: task.priority,
      dueDate: task.dueDate,
      status: task.status,
      order: task.order,
    });
  }

  // Method not allowed
  return res.status(405).json({ error: 'Method not allowed' });
}
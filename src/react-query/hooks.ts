import { useQuery } from '@tanstack/react-query';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string | null;
  status: 'backlog' | 'in-progress' | 'done';
  order: number;
  boardId?: string;
}

export interface Comment {
  id: string;
  text: string;
  createdAt: string;
  user: string;
}

export interface Board {
  id: string;
  name: string;
  color: string;
  order: number;
}

export interface TasksQueryResult {
  tasks: Task[];
  total: number;
  page: number;
  totalPages: number;
}

/**
 * Fetches tasks from the API with optional priority filtering and pagination.
 * 
 * @param options.priority - Optional priority filter ('low' | 'medium' | 'high' | 'urgent')
 * @param options.page - Page number (default: 1)
 * @param options.limit - Items per page (default: 20, max: 100)
 */
export const useTasksQuery = (options?: {
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  page?: number;
  limit?: number;
}) => {
  const priority = options?.priority;
  const page = options?.page ?? 1;
  const limit = options?.limit ?? 20;

  return useQuery<TasksQueryResult>({
    queryKey: ['tasks', { priority, page, limit }],
    queryFn: async () => {
      const url = new URL('/api/tasks', window.location.origin);
      
      if (priority) {
        url.searchParams.set('priority', priority);
      }
      url.searchParams.set('page', String(page));
      url.searchParams.set('limit', String(limit));

      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch tasks');
      return res.json();
    },
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 2, // refetch every 2 minutes for live updates
  });
};

/**
 * Fetches all boards from the API.
 */
export const useBoardsQuery = () => {
  return useQuery<Board[]>({
    queryKey: ['boards'],
    queryFn: async () => {
      const res = await fetch('/api/boards');
      if (!res.ok) throw new Error('Failed to fetch boards');
      return res.json();
    },
    staleTime: 1000 * 60 * 10,
  });
};

/**
 * Fetches comments for a specific task.
 * 
 * @param taskId - The task ID to fetch comments for
 */
export const useTaskComments = (taskId: string) => {
  return useQuery<Comment[]>({
    queryKey: ['comments', taskId],
    queryFn: async () => {
      const res = await fetch(`/api/tasks/${taskId}/comments`);
      if (!res.ok) throw new Error('Failed to fetch comments');
      return res.json();
    },
    staleTime: 1000 * 60 * 5,
  });
};
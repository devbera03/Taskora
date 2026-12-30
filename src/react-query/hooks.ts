import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type {
  Attachment,
  Board,
  Comment,
  CreateTaskInput,
  Task,
  TaskPriority,
  TasksQueryResult,
  TaskStatus,
  UpdateTaskInput,
} from '@/lib/task-types';

export type {
  Attachment,
  Board,
  Comment,
  CreateTaskInput,
  Task,
  TaskPriority,
  TasksQueryResult,
  TaskStatus,
  UpdateTaskInput,
};

async function parseError(res: Response, fallback: string): Promise<Error> {
  try {
    const data = (await res.json()) as { error?: string };
    return new Error(data.error || fallback);
  } catch {
    return new Error(fallback);
  }
}

/**
 * Fetches tasks from the API with optional filtering and pagination.
 */
export const useTasksQuery = (options?: {
  priority?: TaskPriority;
  boardId?: string;
  page?: number;
  limit?: number;
}) => {
  const priority = options?.priority;
  const boardId = options?.boardId;
  const page = options?.page ?? 1;
  const limit = options?.limit ?? 20;

  return useQuery<TasksQueryResult>({
    queryKey: ['tasks', { priority, boardId, page, limit }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (priority) params.set('priority', priority);
      if (boardId) params.set('boardId', boardId);
      params.set('page', String(page));
      params.set('limit', String(limit));

      const res = await fetch(`/api/tasks?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch tasks');
      return res.json();
    },
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 2,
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
      const data = (await res.json()) as { boards?: Board[] } | Board[];
      return Array.isArray(data) ? data : data.boards ?? [];
    },
    staleTime: 1000 * 60 * 10,
  });
};

export function useCreateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateTaskInput) => {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      if (!res.ok) throw await parseError(res, 'Failed to create task');
      return (await res.json()) as Task;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['boards'] });
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...patch }: UpdateTaskInput & { id: string }) => {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw await parseError(res, 'Failed to update task');
      return (await res.json()) as Task;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['boards'] });
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      if (!res.ok) throw await parseError(res, 'Failed to delete task');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['boards'] });
    },
  });
}

export function useReorderTasks() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (columns: Partial<Record<TaskStatus, string[]>>) => {
      const res = await fetch('/api/tasks/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ columns }),
      });
      if (!res.ok) throw await parseError(res, 'Failed to reorder tasks');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

export function useCreateBoard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: { name: string; color?: string }) => {
      const res = await fetch('/api/boards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      if (!res.ok) throw await parseError(res, 'Failed to create board');
      return (await res.json()) as Board;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] });
    },
  });
}

export function useDeleteBoard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/boards/${id}`, { method: 'DELETE' });
      if (!res.ok) throw await parseError(res, 'Failed to delete board');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] });
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

/**
 * Fetches comments for a specific task.
 */
export const useTaskComments = (taskId: string | null) => {
  return useQuery<Comment[]>({
    queryKey: ['comments', taskId],
    queryFn: async () => {
      const res = await fetch(`/api/tasks/${taskId}/comments`);
      if (!res.ok) throw new Error('Failed to fetch comments');
      return res.json();
    },
    enabled: Boolean(taskId),
    staleTime: 1000 * 60 * 5,
  });
};

export function useAddComment(taskId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (text: string) => {
      const res = await fetch(`/api/tasks/${taskId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw await parseError(res, 'Failed to add comment');
      return (await res.json()) as Comment;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', taskId] });
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

export const useTaskAttachments = (taskId: string | null) => {
  return useQuery<Attachment[]>({
    queryKey: ['attachments', taskId],
    queryFn: async () => {
      const res = await fetch(`/api/tasks/${taskId}/attachments`);
      if (!res.ok) throw new Error('Failed to fetch attachments');
      return res.json();
    },
    enabled: Boolean(taskId),
    staleTime: 1000 * 60 * 5,
  });
};

export function useUploadAttachment(taskId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(`/api/tasks/${taskId}/attachments`, {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) throw await parseError(res, 'Failed to upload attachment');
      return (await res.json()) as Attachment;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attachments', taskId] });
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

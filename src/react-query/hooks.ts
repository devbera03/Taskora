import { useQuery } from '@tanstack/react-query';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string | null;
  status: 'backlog' | 'in-progress' | 'done';
  order: number;
}

export const useTasksQuery = () => {
  return useQuery<Task[]>({
    queryKey: ['tasks'],
    queryFn: async () => {
      const url = new URL('/api/tasks', window.location.origin);
      const priority = new URLSearchParams(url.search).get('priority');
      if (priority) {
        url.searchParams.set('priority', priority);
      }
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch tasks');
      return res.json();
    },
    staleTime: 1000 * 60 * 5,
  });
};
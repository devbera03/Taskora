export type TaskStatus = 'backlog' | 'in-progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export const TASK_STATUSES: TaskStatus[] = ['backlog', 'in-progress', 'done'];
export const TASK_PRIORITIES: TaskPriority[] = ['low', 'medium', 'high', 'urgent'];

export const ASSIGNEES = [
  'Dev Bera',
  'Alex Morgan',
  'Maya Chen',
  'Priya Shah',
] as const;

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string | null;
  status: TaskStatus;
  order: number;
  boardId: string | null;
  assignee: string;
  createdAt?: string;
  commentCount?: number;
  attachmentCount?: number;
}

export interface Board {
  id: string;
  name: string;
  color: string;
  order: number;
  createdAt?: string;
  taskCount?: number;
}

export interface Comment {
  id: string;
  taskId?: string;
  text: string;
  createdAt: string;
  user: string;
}

export interface Attachment {
  id: string;
  taskId: string;
  name: string;
  storedName?: string;
  size?: number;
  createdAt: string;
  user: string;
}

export interface TasksQueryResult {
  tasks: Task[];
  total: number;
  page: number;
  totalPages: number;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
  status?: TaskStatus;
  boardId?: string | null;
  assignee?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
  status?: TaskStatus;
  order?: number;
  boardId?: string | null;
  assignee?: string;
}

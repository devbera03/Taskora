export type ViewMode = 'list' | 'board' | 'overview';

export type RightPanel = 'chat' | 'brain' | null;

export type MenuId = 'filter' | 'sort' | 'notifications' | 'avatar' | 'apps' | null;

export interface WorkspaceNotification {
  id: string;
  taskId: string;
  kind: 'overdue' | 'urgent' | 'due-soon' | 'done';
  title: string;
  detail: string;
}

export interface FilterState {
  search: string;
  priority: '' | 'low' | 'medium' | 'high' | 'urgent';
  assignee: string;
}

export interface SortState {
  key: 'manual' | 'priority' | 'dueDate' | 'title';
  direction: 'asc' | 'desc';
}

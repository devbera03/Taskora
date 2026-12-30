import { useTasksQuery } from '@/react-query/hooks';
import { useState } from 'react';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string | null;
  status: 'backlog' | 'in-progress' | 'done';
  order: number;
}

export function TaskList() {
  const { data, isLoading, isError } = useTasksQuery();
  const [activeBoard, setActiveBoard] = useState<'backlog' | 'in-progress' | 'done'>('backlog');
  const [selectedPriority, setSelectedPriority] = useState<'low' | 'medium' | 'high' | 'urgent' | '' >('');

  if (!data || isLoading) {
    return <div>Loading tasks...</div>;
  }

  const filteredTasks = data.tasks.filter(t => t.status === activeBoard);
  const priorityFilteredTasks = selectedPriority
    ? filteredTasks.filter(t => t.priority === selectedPriority)
    : filteredTasks;

  const statuses = ['backlog', 'in-progress', 'done'];
  const pageSize = 20;

  return (
    <div className="space-y-6">
      {/* Priority Filter */}
      <div className="border-b pb-4 mb-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Filter by Priority</h3>
        <select
          value={selectedPriority}
          onChange={(e) => setSelectedPriority(e.target.value as 'low' | 'medium' | 'high' | 'urgent')}
          className="border rounded p-2 w-48"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {statuses.map((status) => (
          <div
            key={status}
            className="border rounded p-4 bg-gray-50 min-h-[300px]"
          >
            <h3 className="font-medium mb-2 text-sm">{status}</h3>
            {filteredTasks
              .filter((t) => t.status === status)
              .filter((t) => !selectedPriority || t.priority === selectedPriority)
              .sort((a, b) => a.order - b.order)
              .map((task) => (
                <div
                  key={task.id}
                  className="border-b pb-2 mb-2 text-sm"
                >
                  <span className="font-medium">{task.title}</span>
                  <span className="text-muted-foreground text-xs">
                    {task.priority}
                  </span>
                </div>
              ))}
            {priorityFilteredTasks.length === 0 && status === activeBoard && (
              <p className="text-muted-foreground text-center py-8">
                <svg
                  className="mx-auto opacity-50"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={1.5}
                >
                  <path d="M21 2a1 1 0 00-1-1H5a1 1 0 00-1 1v3" />
                  <path d="M1 8l8 6 7-3L1 13l8 6V8z" />
                  <path d="M1 16l8 6 7-3L1 19l8-6V16z" />
                </svg>
                No tasks for this board
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Pagination */}
      {data.total > pageSize && (
        <div className="mt-6 flex justify-between text-sm text-muted-foreground">
          <span>Showing {data.page} of {data.totalPages} pages</span>
          <span>
            {data.page > 1 ? (
              '< Prev'
            ) : (
              'Prev'
            )}
            {data.page < data.totalPages ? (
              'Next >'
            ) : (
              'Next'
            )}
          </span>
        </div>
      )}
    </div>
  );
}
import { useTasksQuery, useBoardsQuery } from '@/react-query/hooks';
import { useState } from 'react';
import { DndContext } from '@dnd-kit/core';
import { useSortable } from '@dnd-kit/sortable';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string | null;
  status: 'backlog' | 'in-progress' | 'done';
  order: number;
  boardId?: string;
}

interface Board {
  id: string;
  name: string;
  color: string;
  order: number;
}

export function TaskList() {
  const { data: tasksData, isLoading: tasksIsLoading } = useTasksQuery();
  const boards = useBoardsQuery();
  const [activeBoard, setActiveBoard] = useState<'backlog' | 'in-progress' | 'done'>('backlog');
  const [selectedPriority, setSelectedPriority] = useState<'low' | 'medium' | 'high' | 'urgent' | '' >('');

  // Get boards data safely
  const boardList = boards.data || [];
  const boardIsLoading = boards.isLoading;
  const boardIsError = boards.isError;

  // Fallback empty state if no tasks data
  if (tasksIsLoading) {
    return <div>Loading tasks...</div>;
  }
  if (!tasksData) {
    return <div>No tasks found.</div>;
  }

  // Filter tasks by active board
  let boardTasks = tasksData.tasks;
  if (activeBoard) {
    boardTasks = tasksData.tasks.filter(t => t.status === activeBoard);
  }

  const filteredTasks = boardTasks.filter(t => !selectedPriority || t.priority === selectedPriority);

  const statuses = ['backlog', 'in-progress', 'done'];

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

      {/* Board Switcher Sidebar */}
      {boardIsLoading ? (
        <p>Loading boards...</p>
      ) : boardIsError ? (
        <p className="text-red-500">Error loading boards</p>
      ) : boardList.length > 0 ? (
        <div className="border-b pb-4 mb-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Boards</h3>
          <select
            onChange={(e) => {
              const boardId = e.target.value;
              const index = parseInt(boardId, 10);
              if (index === 0) setActiveBoard('backlog');
              if (index === 1) setActiveBoard('in-progress');
              if (index === 2) setActiveBoard('done');
            }}
            className="border rounded p-2 w-48 mb-2"
          >
            <option value="0">All Boards</option>
            {boardList.map((board, index) => (
              <option
                key={board.id}
                value={String(index + 1)}
                style={{ color: board.color, backgroundColor: board.color }}
              >
                {board.name}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">
          <svg
            className="mr-2 opacity-50"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeWidth={1.5}
          >
            <path d="M21 2a1 1 0 00-1-1H5a1 1 0 00-1 1v3" />
            <path d="M1 8l8 6 7-3L1 13l8 6V8z" />
            <path d="M1 16l8 6 7-3L1 19l8-6V16z" />
          </svg>
          No boards found. Create one above.
        </p>
      )}

      {/* DnD Context - tasks are reordered via onSortUpdate */}
      <DndContext>
        <div className="grid grid-cols-3 gap-6">
          {statuses.map((status) => (
            <div
              key={status}
              className="border rounded p-4 bg-gray-50 min-h-[300px]"
            >
              <h3 className="font-medium mb-2 text-sm">{status}</h3>
              {boardTasks
                .filter((t) => t.status === status)
                .sort((a, b) => a.order - b.order)
                .map((task) => {
                  const sortable = useSortable({
                    id: task.id,
                  });

                  return (
                    <div
                      key={task.id}
                      className={`border-b pb-2 mb-2 text-sm ${sortable.active ? 'opacity-50' : ''}`}
                    >
                      <span className="font-medium">{task.title}</span>
                      <span className="text-muted-foreground text-xs">
                        {task.priority}
                      </span>
                    </div>
                  );
                })}
              {boardTasks.length === 0 && status === activeBoard && (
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
      </DndContext>

      {/* Pagination */}
      {tasksData.total > 20 && (
        <div className="mt-6 flex justify-between text-sm text-muted-foreground">
          <span>Showing {tasksData.page} of {tasksData.totalPages} pages</span>
          <span>
            {tasksData.page > 1 ? (
              '< Prev'
            ) : (
              'Prev'
            )}
            {tasksData.page < tasksData.totalPages ? (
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
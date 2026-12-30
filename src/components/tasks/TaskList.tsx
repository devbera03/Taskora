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
  const { data: tasks, isLoading } = useTasksQuery();
  const [activeBoard, setActiveBoard] = useState('backlog');

  if (!tasks || isLoading) {
    return <div>Loading tasks...</div>;
  }

  const filteredTasks = tasks.filter(t => t.status === activeBoard);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Tasks</h2>
      <div className="grid grid-cols-3 gap-4">
        {['backlog', 'in-progress', 'done'].map((status) => (
          <div
            key={status}
            className="border rounded p-4 bg-gray-50"
          >
            <h3 className="font-medium mb-2">{status}</h3>
            <div>
              {filteredTasks
                .filter((t) => t.status === status)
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
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
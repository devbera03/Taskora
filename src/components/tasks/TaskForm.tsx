import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { createTask } from '@/app/api/tasks/route';

export function TaskForm() {
  const { register, handleSubmit, formState: { errors, isSubmiting } } = useForm({
    mode: 'onSubmit',
  });

  const mutation = useMutation({
    mutationFn: async (data: { title: string; description: string; priority?: string; dueDate?: string }) => {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' },
      });
      if (!res.ok) throw new Error('Failed to create task');
      return res.json();
    },
    onSuccess: () => {
      // will be handled by parent with queryClient
    },
  });

  const onSubmit = async (data: { title: string; description: string; priority?: string; dueDate?: string }) => {
    await mutation.mutateAsync(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          {...register('title', { required: 'Title is required' })}
          id="title"
          className="border rounded w-full p-2"
        />
        {errors.title && <p className="text-red-500 text-sm mt-1" role="alert">{errors.title.message}</p>}
      </div>

      <div>
        <label htmlFor="priority">Priority</label>
        <select {...register('priority')} id="priority" className="border rounded w-full p-2">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
        {errors.priority && <p className="text-red-500 text-sm mt-1" role="alert">{errors.priority.message}</p>}
      </div>

      <div>
        <label htmlFor="dueDate">Due Date</label>
        <input
          {...register('dueDate')}
          id="dueDate"
          type="date"
          className="border rounded w-full p-2"
        />
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          {...register('description')}
          id="description"
          rows={3}
          className="border rounded w-full p-2"
        />
        {errors.description && <p className="text-red-500 text-sm mt-1" role="alert">{errors.description.message}</p>}
      </div>

      <button type="submit" className="mt-4 bg-primary text-white px-4 py-2 rounded" disabled={isSubmiting} data-testid="task-form-create-btn">
        Create
      </button>
    </form>
  );
}
import { useForm } from 'react-hook-form';

export function TaskForm() {
  const methods = useForm<{ title: string; description: string; priority?: string; dueDate?: string }>({
    mode: 'onSubmit',
  });
  const { register, handleSubmit, formState: { errors, isSubmitting } } = methods;

  return (
    <form onSubmit={handleSubmit((data) => {
      // submission handled by parent with mutation
    })}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          ref={register('title', { required: 'Title is required' }) as any}
          id="title"
          type="text"
          placeholder="Enter title"
          className="border rounded w-full p-2"
        />
        {errors.title && <p className="text-red-500 text-sm mt-1" role="alert">{typeof errors.title === 'string' ? errors.title : errors.title.message}</p>}
        
        <label htmlFor="priority">Priority</label>
        <select
          ref={register('priority') as any}
          id="priority"
          className="border rounded w-full p-2"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
        {errors.priority && <p className="text-red-500 text-sm mt-1" role="alert">{typeof errors.priority === 'string' ? errors.priority : errors.priority.message}</p>}
        
        <label htmlFor="dueDate">Due Date</label>
        <input
          ref={register('dueDate') as any}
          id="dueDate"
          type="date"
          className="border rounded w-full p-2"
        />
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          ref={register('description') as any}
          id="description"
          rows={3}
          className="border rounded w-full p-2"
        />
        {errors.description && <p className="text-red-500 text-sm mt-1" role="alert">{typeof errors.description === 'string' ? errors.description : errors.description.message}</p>}
      </div>

      <button type="submit" className="mt-4 bg-primary text-white px-4 py-2 rounded" disabled={isSubmitting} data-testid="task-form-create-btn">
        Create
      </button>
    </form>
  );
}
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { sanitizeText } from '../../lib/sanitize';
import {
  ASSIGNEES,
  PRIORITY_META,
  STATUS_META,
  TASK_PRIORITIES,
  TASK_STATUSES,
  type TaskPriority,
  type TaskStatus,
} from '@/lib/task-utils';

export interface TaskFormValues {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
  boardId?: string;
  status: TaskStatus;
  assignee: string;
}

export interface TaskFormProps {
  onSubmit?: (values: TaskFormValues) => Promise<void> | void;
  boards?: { id: string; name: string }[];
  defaultBoardId?: string;
  defaultStatus?: TaskStatus;
  defaultAssignee?: string;
  onCancel?: () => void;
}

const fieldClass =
  'w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-faint transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25';
const labelClass = 'mb-1 block text-xs font-semibold text-muted-ink';

export function TaskForm({
  onSubmit,
  boards = [],
  defaultBoardId = '',
  defaultStatus = 'backlog',
  defaultAssignee = ASSIGNEES[0],
  onCancel,
}: TaskFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
    clearErrors,
  } = useForm<TaskFormValues>({
    mode: 'onSubmit',
    defaultValues: {
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
      boardId: defaultBoardId,
      status: defaultStatus,
      assignee: defaultAssignee,
    },
  });

  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleFormSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    const title = sanitizeText(values.title);
    if (!title) {
      setError('title', { message: 'Title is required' });
      return;
    }
    clearErrors('title');
    try {
      await onSubmit?.({
        ...values,
        title,
        description: sanitizeText(values.description),
      });
      reset({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: '',
        boardId: values.boardId,
        status: defaultStatus,
        assignee: defaultAssignee,
      });
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Could not create task'
      );
    }
  });

  return (
    <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="title" className="sr-only">
          Title
        </label>
        <input
          id="title"
          type="text"
          placeholder="What needs to be done?"
          autoComplete="off"
          autoFocus
          aria-invalid={errors.title ? true : undefined}
          className="w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[15px] font-semibold text-ink placeholder:font-normal placeholder:text-faint transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
          {...register('title', { required: 'Title is required' })}
        />
        {errors.title && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
            {errors.title.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          Description
        </label>
        <textarea
          id="description"
          rows={2}
          placeholder="Add details (optional)"
          className={`${fieldClass} resize-none`}
          {...register('description')}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="status" className={labelClass}>
            Status
          </label>
          <select id="status" className={fieldClass} {...register('status')}>
            {TASK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_META[status].label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="priority" className={labelClass}>
            Priority
          </label>
          <select id="priority" className={fieldClass} {...register('priority')}>
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {PRIORITY_META[priority].label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="assignee" className={labelClass}>
            Assignee
          </label>
          <select id="assignee" className={fieldClass} {...register('assignee')}>
            {ASSIGNEES.map((assignee) => (
              <option key={assignee} value={assignee}>
                {assignee}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="dueDate" className={labelClass}>
            Due date
          </label>
          <input
            id="dueDate"
            type="date"
            className={fieldClass}
            {...register('dueDate')}
          />
        </div>
      </div>

      {boards.length > 0 && (
        <div>
          <label htmlFor="boardId" className={labelClass}>
            Space
          </label>
          <select id="boardId" className={fieldClass} {...register('boardId')}>
            <option value="">No space</option>
            {boards.map((board) => (
              <option key={board.id} value={board.id}>
                {board.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {submitError && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {submitError}
        </p>
      )}

      <div className="flex items-center justify-end gap-2 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
          disabled={isSubmitting}
          data-testid="task-form-create-btn"
        >
          {isSubmitting ? 'Creating...' : 'Create'}
        </button>
      </div>
    </form>
  );
}

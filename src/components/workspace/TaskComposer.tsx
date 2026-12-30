'use client';

import { useRef } from 'react';
import { X } from 'lucide-react';
import { TaskForm, type TaskFormValues } from '@/components/tasks/TaskForm';
import { STATUS_META, type TaskStatus } from '@/lib/task-utils';
import { useDialogFocus } from './useDialogFocus';

interface TaskComposerProps {
  boards: { id: string; name: string }[];
  defaultBoardId?: string;
  defaultStatus?: TaskStatus;
  onSubmit: (values: TaskFormValues) => Promise<void>;
  onClose: () => void;
}

export function TaskComposer({
  boards,
  defaultBoardId = '',
  defaultStatus = 'backlog',
  onSubmit,
  onClose,
}: TaskComposerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogFocus(dialogRef, onClose);

  const handleSubmit = async (values: TaskFormValues) => {
    await onSubmit(values);
    onClose();
  };

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto p-4 outline-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-composer-title"
    >
      <div
        className="absolute inset-0 bg-[#1b1b1f]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="animate-pop relative my-auto w-full max-w-[540px] rounded-[22px] border border-line bg-white shadow-[0_32px_80px_-24px_rgba(20,20,30,0.45)]">
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
          <div>
            <h2 id="task-composer-title" className="font-display text-[18px] font-bold tracking-[-0.02em] text-ink">
              Create task
            </h2>
            <p className="mt-0.5 text-[12px] text-muted-ink">
              {STATUS_META[defaultStatus].label} · Add details now or refine them later.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close task composer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-ink transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="px-6 py-5">
          <TaskForm
            onSubmit={handleSubmit}
            boards={boards}
            defaultBoardId={defaultBoardId}
            defaultStatus={defaultStatus}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}

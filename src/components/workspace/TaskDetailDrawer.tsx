'use client';

import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  FileText,
  MessageSquare,
  Paperclip,
  Send,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  useAddComment,
  useTaskAttachments,
  useTaskComments,
  useUploadAttachment,
  type Board,
  type Task,
  type TaskPriority,
  type TaskStatus,
} from '@/react-query/hooks';
import {
  ASSIGNEES,
  PRIORITY_META,
  STATUS_META,
  TASK_PRIORITIES,
  TASK_STATUSES,
  formatFileSize,
  formatRelativeTime,
} from '@/lib/task-utils';
import { Avatar, StatusIcon } from './ui';
import { useDialogFocus } from './useDialogFocus';

interface TaskDetailDrawerProps {
  task: Task;
  boards: Board[];
  onClose: () => void;
  onUpdate: (patch: Partial<Task>) => void;
  onDelete: () => void;
}

const fieldClass =
  'w-full rounded-xl border border-line bg-white px-3 py-2 text-[13px] font-medium text-ink outline-none transition focus:border-brand/60 focus:ring-2 focus:ring-brand/15';
const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-faint';

export function TaskDetailDrawer({
  task,
  boards,
  onClose,
  onUpdate,
  onDelete,
}: TaskDetailDrawerProps) {
  const [titleDraft, setTitleDraft] = useState(task.title);
  const [descriptionDraft, setDescriptionDraft] = useState(task.description);
  const [tab, setTab] = useState<'comments' | 'attachments'>('comments');
  const [commentText, setCommentText] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const skipTitleCommitRef = useRef(false);
  useDialogFocus(dialogRef, onClose);

  const commentsQuery = useTaskComments(task.id);
  const addComment = useAddComment(task.id);
  const attachmentsQuery = useTaskAttachments(task.id);
  const uploadAttachment = useUploadAttachment(task.id);

  const commitTitle = () => {
    if (skipTitleCommitRef.current) {
      skipTitleCommitRef.current = false;
      return;
    }
    const next = titleDraft.trim();
    if (!next) {
      setTitleDraft(task.title);
      return;
    }
    if (next !== task.title) onUpdate({ title: next });
  };

  const commitDescription = () => {
    const next = descriptionDraft.trim();
    if (next !== task.description) onUpdate({ description: next });
  };

  const handleCommentSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const text = commentText.trim();
    if (!text) return;
    try {
      await addComment.mutateAsync(text);
      setCommentText('');
    } catch {
      // Error surfaced via addComment.isError below.
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      await uploadAttachment.mutateAsync(file);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed');
    } finally {
      event.target.value = '';
    }
  };

  const comments = commentsQuery.data ?? [];
  const attachments = attachmentsQuery.data ?? [];
  const commentCount = commentsQuery.data?.length ?? task.commentCount ?? 0;
  const attachmentCount = attachmentsQuery.data?.length ?? task.attachmentCount ?? 0;
  const activeBoard = boards.find((board) => board.id === task.boardId);
  const assigneeOptions = Array.from(new Set<string>([...ASSIGNEES, task.assignee]));

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex justify-end outline-none"
      role="dialog"
      aria-modal="true"
      aria-label={`Task details: ${task.title}`}
    >
      <div
        className="absolute inset-0 bg-[#1b1b1f]/40 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="animate-pop relative flex h-full w-full max-w-[560px] flex-col overflow-hidden bg-white shadow-[-24px_0_80px_-30px_rgba(20,20,30,0.45)]">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 text-[12px] font-medium text-muted-ink">
            <StatusIcon status={task.status} className="h-4 w-4 shrink-0" />
            <span className="truncate">{activeBoard?.name ?? 'No space'}</span>
            <span className="text-faint" aria-hidden="true">
              /
            </span>
            <span className="truncate text-faint">Task</span>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={onDelete}
              aria-label="Delete task"
              title="Delete task"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-ink transition hover:bg-[#ffefef] hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close task details"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-ink transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <label htmlFor="detail-title" className="sr-only">
            Task title
          </label>
          <input
            id="detail-title"
            data-autofocus
            value={titleDraft}
            onChange={(event) => setTitleDraft(event.target.value)}
            onBlur={commitTitle}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                event.currentTarget.blur();
              }
              if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                skipTitleCommitRef.current = true;
                setTitleDraft(task.title);
                event.currentTarget.blur();
              }
            }}
            className="-mx-2 w-[calc(100%+1rem)] rounded-lg border border-transparent px-2 py-1 font-display text-[22px] font-bold leading-snug tracking-[-0.025em] text-ink outline-none transition hover:border-line focus:border-brand/50 focus:bg-white focus:ring-2 focus:ring-brand/15"
          />

          <label htmlFor="detail-description" className="sr-only">
            Description
          </label>
          <textarea
            id="detail-description"
            value={descriptionDraft}
            onChange={(event) => setDescriptionDraft(event.target.value)}
            onBlur={commitDescription}
            placeholder="Add a description..."
            rows={3}
            className="mt-2 w-full resize-y rounded-xl border border-transparent bg-transparent px-2 py-2 text-[13.5px] leading-relaxed text-body outline-none transition placeholder:text-faint hover:border-line focus:border-brand/50 focus:bg-white focus:ring-2 focus:ring-brand/15"
          />

          <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-line bg-[#fbfbfc] p-4 sm:grid-cols-2">
            <div>
              <label htmlFor="detail-status" className={labelClass}>
                Status
              </label>
              <select
                id="detail-status"
                value={task.status}
                onChange={(event) =>
                  onUpdate({ status: event.target.value as TaskStatus })
                }
                className={fieldClass}
              >
                {TASK_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {STATUS_META[status].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="detail-priority" className={labelClass}>
                Priority
              </label>
              <select
                id="detail-priority"
                value={task.priority}
                onChange={(event) =>
                  onUpdate({ priority: event.target.value as TaskPriority })
                }
                className={fieldClass}
              >
                {TASK_PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {PRIORITY_META[priority].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="detail-assignee" className={labelClass}>
                Assignee
              </label>
              <select
                id="detail-assignee"
                value={task.assignee}
                onChange={(event) => onUpdate({ assignee: event.target.value })}
                className={fieldClass}
              >
                {assigneeOptions.map((person) => (
                  <option key={person} value={person}>
                    {person}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="detail-due-date" className={labelClass}>
                Due date
              </label>
              <input
                id="detail-due-date"
                type="date"
                value={task.dueDate ?? ''}
                onChange={(event) =>
                  onUpdate({ dueDate: event.target.value || null })
                }
                className={fieldClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="detail-space" className={labelClass}>
                Space
              </label>
              <select
                id="detail-space"
                value={task.boardId ?? ''}
                onChange={(event) =>
                  onUpdate({ boardId: event.target.value || null })
                }
                className={fieldClass}
              >
                <option value="">No space</option>
                {boards.map((board) => (
                  <option key={board.id} value={board.id}>
                    {board.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Task activity"
            className="mt-6 flex items-center gap-1 border-b border-line"
          >
            <button
              type="button"
              role="tab"
              id="detail-tab-comments"
              aria-selected={tab === 'comments'}
              aria-controls="detail-panel-comments"
              onClick={() => setTab('comments')}
              className={`inline-flex items-center gap-1.5 border-b-2 px-3 pb-2.5 pt-1 text-[13px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                tab === 'comments'
                  ? 'border-brand text-ink'
                  : 'border-transparent text-muted-ink hover:text-ink'
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              Comments
              <span className="rounded-md bg-cloud px-1.5 py-0.5 text-[10px] font-bold text-muted-ink">
                {commentCount}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              id="detail-tab-attachments"
              aria-selected={tab === 'attachments'}
              aria-controls="detail-panel-attachments"
              onClick={() => setTab('attachments')}
              className={`inline-flex items-center gap-1.5 border-b-2 px-3 pb-2.5 pt-1 text-[13px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                tab === 'attachments'
                  ? 'border-brand text-ink'
                  : 'border-transparent text-muted-ink hover:text-ink'
              }`}
            >
              <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
              Attachments
              <span className="rounded-md bg-cloud px-1.5 py-0.5 text-[10px] font-bold text-muted-ink">
                {attachmentCount}
              </span>
            </button>
          </div>

          {tab === 'comments' ? (
            <div
              role="tabpanel"
              id="detail-panel-comments"
              aria-labelledby="detail-tab-comments"
              className="pt-4"
            >
              {commentsQuery.isLoading ? (
                <div className="space-y-3">
                  {[0, 1].map((index) => (
                    <div key={index} className="flex gap-2.5">
                      <div className="h-7 w-7 animate-pulse rounded-full bg-cloud" />
                      <div className="h-14 flex-1 animate-pulse rounded-xl bg-cloud" />
                    </div>
                  ))}
                </div>
              ) : commentsQuery.isError ? (
                <p role="alert" className="rounded-xl bg-[#ffefef] px-3 py-2 text-[12px] font-medium text-destructive">
                  Could not load comments. {(commentsQuery.error as Error).message}
                </p>
              ) : (
                <>
                  {comments.length === 0 ? (
                    <div className="flex items-center gap-3 rounded-xl border border-dashed border-line px-3.5 py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cloud text-faint">
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="text-[12.5px] text-muted-ink">
                        No comments yet. Start the conversation below.
                      </p>
                    </div>
                  ) : (
                    <ul className="space-y-3.5">
                      {comments.map((comment) => (
                        <li key={comment.id} className="flex items-start gap-2.5">
                          <Avatar name={comment.user} size="md" />
                          <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md bg-cloud px-3.5 py-2.5">
                            <p className="flex flex-wrap items-baseline gap-x-2 text-[12px]">
                              <span className="font-bold text-ink">{comment.user}</span>
                              <span className="text-[11px] text-faint">
                                {formatRelativeTime(comment.createdAt)}
                              </span>
                            </p>
                            <p className="mt-1 whitespace-pre-wrap break-words text-[13px] leading-relaxed text-body">
                              {comment.text}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              <form onSubmit={handleCommentSubmit} className="mt-4 flex items-start gap-2.5">
                <Avatar name="Dev Bera" size="md" />
                <div className="flex-1 rounded-2xl border border-line bg-white p-1.5 pl-3.5 transition focus-within:border-brand/50 focus-within:ring-2 focus-within:ring-brand/15">
                  <label htmlFor="detail-comment" className="sr-only">
                    Comment text
                  </label>
                  <input
                    id="detail-comment"
                    value={commentText}
                    onChange={(event) => setCommentText(event.target.value)}
                    placeholder="Write a comment..."
                    autoComplete="off"
                    className="w-full bg-transparent py-1.5 text-[13px] text-ink outline-none placeholder:text-faint"
                  />
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="hidden text-[11px] text-faint sm:inline">
                      Keep the team in the loop
                    </span>
                    <button
                      type="submit"
                      disabled={addComment.isPending || !commentText.trim()}
                      aria-label="Send comment"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white transition hover:bg-brand-dark disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </form>
              {addComment.isError && (
                <p role="alert" className="mt-2 text-[12px] font-medium text-destructive">
                  {(addComment.error as Error).message}
                </p>
              )}
            </div>
          ) : (
            <div
              role="tabpanel"
              id="detail-panel-attachments"
              aria-labelledby="detail-tab-attachments"
              className="pt-4"
            >
              {attachmentsQuery.isLoading ? (
                <div className="space-y-2">
                  {[0, 1].map((index) => (
                    <div key={index} className="h-14 animate-pulse rounded-xl bg-cloud" />
                  ))}
                </div>
              ) : attachmentsQuery.isError ? (
                <p role="alert" className="rounded-xl bg-[#ffefef] px-3 py-2 text-[12px] font-medium text-destructive">
                  Could not load attachments. {(attachmentsQuery.error as Error).message}
                </p>
              ) : attachments.length === 0 ? (
                <div className="flex items-center gap-3 rounded-xl border border-dashed border-line px-3.5 py-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cloud text-faint">
                    <Paperclip className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-[12.5px] text-muted-ink">
                    No attachments yet. Add a file to share it with the team.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {attachments.map((attachment) => (
                    <li
                      key={attachment.id}
                      className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-deep">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <a
                          href={`/api/tasks/${task.id}/attachments/${attachment.id}`}
                          download={attachment.name}
                          className="block truncate rounded-sm text-[13px] font-semibold text-ink underline-offset-2 transition hover:text-brand-deep hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                        >
                          {attachment.name}
                        </a>
                        <p className="mt-0.5 text-[11.5px] text-muted-ink">
                          {formatFileSize(attachment.size)} · {attachment.user} ·{' '}
                          {formatRelativeTime(attachment.createdAt)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <label
                htmlFor="detail-attachment"
                className="mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#cfcfe0] bg-[#faf9ff] px-3 py-3 text-[13px] font-semibold text-brand-deep transition hover:border-brand/50 hover:bg-brand-soft/70 focus-within:ring-2 focus-within:ring-brand/30"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                {uploadAttachment.isPending ? 'Uploading...' : 'Upload file'}
              </label>
              <input
                id="detail-attachment"
                type="file"
                onChange={handleFileChange}
                className="sr-only"
              />
              {uploadError && (
                <p role="alert" className="mt-2 text-[12px] font-medium text-destructive">
                  {uploadError}
                </p>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

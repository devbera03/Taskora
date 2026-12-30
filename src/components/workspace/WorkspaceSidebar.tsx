'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import {
  Check,
  Hash,
  Home,
  Inbox,
  Layers,
  ListTodo,
  Plus,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { ASSIGNEES, avatarColor, avatarInitials } from '@/lib/task-utils';
import type { Board } from '@/lib/task-types';
import { LogoMark } from '@/components/brand/Logo';
import { useDialogFocus } from './useDialogFocus';

interface SidebarContentProps {
  boards: Board[];
  activeBoardId: string;
  activeAssignee: string;
  isLoading: boolean;
  notificationsCount: number;
  onSelectBoard: (id: string) => void;
  onGoHome: () => void;
  onMyTasks: () => void;
  onShowNotifications: () => void;
  onCreateBoard: (name: string) => Promise<unknown>;
  onDeleteBoard: (id: string) => void;
  onOpenChat: () => void;
  onNavigate?: () => void;
}

const CHANNELS = ['launch-plan', 'design-review', 'general'];

function SidebarContent({
  boards,
  activeBoardId,
  activeAssignee,
  isLoading,
  notificationsCount,
  onSelectBoard,
  onGoHome,
  onMyTasks,
  onShowNotifications,
  onCreateBoard,
  onDeleteBoard,
  onOpenChat,
  onNavigate,
}: SidebarContentProps) {
  const inputId = useId();
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const totalTasks = boards.reduce((sum, board) => sum + (board.taskCount ?? 0), 0);

  const handleCreate = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Space name is required');
      return;
    }
    setPending(true);
    setError(null);
    try {
      await onCreateBoard(trimmed);
      setName('');
      setCreating(false);
      onNavigate?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create space');
    } finally {
      setPending(false);
    }
  };

  const navItemClass = (active: boolean) =>
    `flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
      active
        ? 'bg-[#ecebff] font-semibold text-[#4b38c7]'
        : 'font-medium text-[#3f3f46] hover:bg-[#ededef] hover:text-ink'
    }`;

  return (
    <div className="flex h-full flex-col gap-1 overflow-y-auto px-2 pb-4">
      <nav aria-label="Workspace" className="space-y-0.5">
        <button
          type="button"
          onClick={() => {
            onGoHome();
            onNavigate?.();
          }}
          aria-label="Home"
          aria-current={activeBoardId === 'all' ? 'page' : undefined}
          className={navItemClass(activeBoardId === 'all')}
        >
          <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="flex-1">Home</span>
        </button>
        <button
          type="button"
          onClick={() => {
            onMyTasks();
            onNavigate?.();
          }}
          aria-label="My Tasks"
          aria-current={activeAssignee === 'Dev Bera' ? 'page' : undefined}
          className={navItemClass(activeAssignee === 'Dev Bera')}
        >
          <User className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="flex-1">My Tasks</span>
          <span className="rounded-md bg-white/70 px-1.5 py-0.5 text-[10px] font-semibold text-muted-ink">
            {ASSIGNEES[0].split(' ')[0]}
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            onShowNotifications();
            onNavigate?.();
          }}
          aria-label="Inbox"
          className={navItemClass(false)}
        >
          <Inbox className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="flex-1">Inbox</span>
          {notificationsCount > 0 && (
            <span className="inline-flex min-w-[18px] items-center justify-center rounded-full bg-[#fa24ce] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
              {notificationsCount}
            </span>
          )}
        </button>
      </nav>

      <div className="mt-4 flex items-center justify-between px-2.5">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
          Spaces
        </h2>
        <button
          type="button"
          onClick={() => {
            setCreating((value) => !value);
            setError(null);
          }}
          aria-label={creating ? 'Cancel new space' : 'Create space'}
          aria-expanded={creating}
          className="inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-ink transition hover:bg-[#e6e6e9] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          {creating ? (
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {creating && (
        <form onSubmit={handleCreate} className="mx-1 mb-1 rounded-xl border border-line bg-white p-2 shadow-sm">
          <label htmlFor={inputId} className="sr-only">
            Space name
          </label>
          <input
            id={inputId}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error) setError(null);
            }}
            placeholder="Space name"
            autoFocus
            maxLength={40}
            className="w-full rounded-lg border border-line bg-cloud px-2.5 py-1.5 text-[12px] text-ink outline-none placeholder:text-faint focus:border-brand/60 focus:bg-white focus:ring-2 focus:ring-brand/15"
          />
          {error && (
            <p role="alert" className="mt-1 text-[11px] font-medium text-destructive">
              {error}
            </p>
          )}
          <div className="mt-2 flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setName('');
                setError(null);
              }}
              className="rounded-md px-2 py-1 text-[11px] font-semibold text-muted-ink transition hover:bg-cloud hover:text-ink"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="rounded-md bg-brand px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50"
            >
              {pending ? 'Adding...' : 'Add'}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-0.5">
        <button
          type="button"
          onClick={() => {
            onGoHome();
            onNavigate?.();
          }}
          aria-label="All spaces"
          aria-current={activeBoardId === 'all' ? 'page' : undefined}
          className={navItemClass(activeBoardId === 'all')}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#202020] text-white">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="flex-1">All Tasks</span>
          <span className="text-[11px] font-medium text-faint">{totalTasks}</span>
        </button>

        {isLoading ? (
          <div className="space-y-1.5 px-1 py-1">
            {[0, 1, 2].map((index) => (
              <div key={index} className="h-8 animate-pulse rounded-lg bg-[#e9e9ec]" />
            ))}
          </div>
        ) : (
          boards.map((board) => {
            const active = activeBoardId === board.id;
            return (
              <div
                key={board.id}
                className={`group flex items-center rounded-lg transition ${
                  active ? 'bg-[#ecebff]' : 'hover:bg-[#ededef]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectBoard(board.id);
                    onNavigate?.();
                  }}
                  aria-label={`Open space ${board.name}`}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                    active
                      ? 'font-semibold text-[#4b38c7]'
                      : 'font-medium text-[#3f3f46] group-hover:text-ink'
                  }`}
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold"
                    style={{ backgroundColor: `${board.color}1f`, color: board.color }}
                    aria-hidden="true"
                  >
                    {board.name.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{board.name}</span>
                  <span className="text-[11px] font-medium text-faint">
                    {board.taskCount ?? 0}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteBoard(board.id)}
                  aria-label={`Delete ${board.name}`}
                  title={`Delete ${board.name}`}
                  className="mr-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-faint opacity-0 transition hover:bg-white hover:text-destructive focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-5 flex items-center justify-between px-2.5">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
          Channels
        </h2>
        <button
          type="button"
          onClick={onOpenChat}
          aria-label="Open team chat"
          className="inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-ink transition hover:bg-[#e6e6e9] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
      <div className="space-y-0.5">
        {CHANNELS.map((channel) => (
          <button
            key={channel}
            type="button"
            onClick={() => {
              onOpenChat();
              onNavigate?.();
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-[#3f3f46] transition hover:bg-[#ededef] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <Hash className="h-4 w-4 shrink-0 text-faint" aria-hidden="true" />
            <span className="truncate">{channel}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 px-2.5">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
          Direct Messages
        </h2>
      </div>
      <div className="space-y-0.5">
        {ASSIGNEES.slice(1).map((person, index) => (
          <button
            key={person}
            type="button"
            onClick={() => {
              onOpenChat();
              onNavigate?.();
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-[#3f3f46] transition hover:bg-[#ededef] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <span className="relative inline-flex shrink-0">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold text-white"
                style={{ backgroundColor: avatarColor(person) }}
                aria-hidden="true"
              >
                {avatarInitials(person)}
              </span>
              {index < 2 && (
                <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-[#f7f7f8] bg-[#1ed760]" />
              )}
            </span>
            <span className="truncate">{person}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto pt-5">
        <div className="rounded-2xl border border-line bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e9fbf0] text-[#16a34a]">
              <Check className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[12px] font-bold text-ink">Free Forever plan</p>
              <p className="text-[11px] text-muted-ink">Unlimited tasks included</p>
            </div>
          </div>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#ececef]">
            <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-[#fa24ce] via-[#7b68ee] to-[#0091ff]" />
          </div>
          <p className="mt-1.5 flex items-center gap-1 text-[11px] text-faint">
            <ListTodo className="h-3 w-3" aria-hidden="true" />
            {totalTasks} tasks across {boards.length} spaces
          </p>
        </div>
      </div>
    </div>
  );
}

interface WorkspaceSidebarProps extends Omit<SidebarContentProps, 'onNavigate'> {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function WorkspaceSidebar({
  mobileOpen,
  onCloseMobile,
  ...contentProps
}: WorkspaceSidebarProps) {
  const mobileRef = useRef<HTMLElement>(null);
  useDialogFocus(mobileRef, onCloseMobile, mobileOpen);

  return (
    <>
      <aside className="hidden w-[230px] shrink-0 flex-col overflow-hidden pt-1 lg:flex">
        <SidebarContent {...contentProps} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            ref={mobileRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Workspace sidebar"
            className="animate-pop absolute inset-y-0 left-0 flex w-[280px] max-w-[85vw] flex-col bg-[#f7f7f8] shadow-2xl outline-none"
          >
            <div className="flex h-[56px] shrink-0 items-center justify-between px-4">
              <span className="inline-flex items-center gap-2">
                <LogoMark className="h-6 w-6" />
                <span className="font-display text-[18px] font-extrabold tracking-[-0.04em] text-ink">
                  Taskora
                </span>
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close sidebar"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-ink transition hover:bg-[#e9e9ec] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <SidebarContent {...contentProps} onNavigate={onCloseMobile} />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

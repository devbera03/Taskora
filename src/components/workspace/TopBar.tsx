'use client';

import Link from 'next/link';
import type { RefObject } from 'react';
import {
  Bell,
  Brain,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Flag,
  Globe,
  LayoutGrid,
  List,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { LogoMark } from '@/components/brand/Logo';
import type { MenuId, RightPanel, ViewMode, WorkspaceNotification } from './types';
import { Avatar } from './ui';

interface TopBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  rightPanel: RightPanel;
  onTogglePanel: (panel: 'chat' | 'brain') => void;
  openMenu: MenuId;
  onToggleMenu: (menu: Exclude<MenuId, null>) => void;
  onCloseMenu: () => void;
  onOpenSidebar: () => void;
  notifications: WorkspaceNotification[];
  onNotificationClick: (taskId: string) => void;
  onMyTasks: () => void;
  onClearFilters: () => void;
}

const NOTIFICATION_STYLES: Record<
  WorkspaceNotification['kind'],
  { icon: typeof CircleAlert; className: string }
> = {
  overdue: { icon: CircleAlert, className: 'bg-[#ffefef] text-[#c62a2f]' },
  urgent: { icon: Flag, className: 'bg-[#fff1e3] text-[#b8610f]' },
  'due-soon': { icon: CalendarClock, className: 'bg-[#e6f4ff] text-[#0075d6]' },
  done: { icon: CheckCircle2, className: 'bg-[#e4f7ee] text-[#157a53]' },
};

function NotificationsPopover({
  notifications,
  onNotificationClick,
}: {
  notifications: WorkspaceNotification[];
  onNotificationClick: (taskId: string) => void;
}) {
  return (
    <div
      role="dialog"
      aria-label="Notifications"
      className="animate-pop absolute right-0 top-11 z-40 w-[330px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-24px_rgba(32,32,32,0.35)]"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h2 className="text-[14px] font-bold tracking-[-0.01em] text-ink">Notifications</h2>
        <span className="rounded-full bg-cloud px-2 py-0.5 text-[11px] font-semibold text-muted-ink">
          {notifications.length}
        </span>
      </div>
      {notifications.length === 0 ? (
        <div className="flex flex-col items-center gap-2 px-6 py-9 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e4f7ee] text-[#157a53]">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="text-[13px] font-semibold text-ink">You&apos;re all caught up</p>
          <p className="text-[12px] text-muted-ink">
            New deadlines and urgent work will show up here.
          </p>
        </div>
      ) : (
        <ul className="max-h-[360px] overflow-y-auto py-1">
          {notifications.map((notification) => {
            const style = NOTIFICATION_STYLES[notification.kind];
            const Icon = style.icon;
            return (
              <li key={notification.id}>
                <button
                  type="button"
                  onClick={() => onNotificationClick(notification.taskId)}
                  className="flex w-full items-start gap-3 px-4 py-2.5 text-left transition hover:bg-cloud focus-visible:bg-cloud focus-visible:outline-none"
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${style.className}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold text-ink">
                      {notification.title}
                    </span>
                    <span className="mt-0.5 block text-[12px] leading-snug text-muted-ink">
                      {notification.detail}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function AccountPopover({
  onMyTasks,
  onClearFilters,
  onCloseMenu,
}: {
  onMyTasks: () => void;
  onClearFilters: () => void;
  onCloseMenu: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-label="Account menu"
      className="animate-pop absolute right-0 top-11 z-40 w-[250px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-24px_rgba(32,32,32,0.35)]"
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
        <Avatar name="Dev Bera" size="lg" />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-bold text-ink">Dev Bera</p>
          <p className="truncate text-[12px] text-muted-ink">dev@taskora.app</p>
        </div>
      </div>
      <div className="p-1.5">
        <button
          type="button"
          onClick={() => {
            onMyTasks();
            onCloseMenu();
          }}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-ink transition hover:bg-cloud focus-visible:bg-cloud focus-visible:outline-none"
        >
          <List className="h-4 w-4 text-muted-ink" aria-hidden="true" />
          My tasks
        </button>
        <button
          type="button"
          onClick={() => {
            onClearFilters();
            onCloseMenu();
          }}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-ink transition hover:bg-cloud focus-visible:bg-cloud focus-visible:outline-none"
        >
          <X className="h-4 w-4 text-muted-ink" aria-hidden="true" />
          Clear filters
        </button>
        <Link
          href="/"
          onClick={onCloseMenu}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-ink transition hover:bg-cloud focus-visible:bg-cloud focus-visible:outline-none"
        >
          <Globe className="h-4 w-4 text-muted-ink" aria-hidden="true" />
          Back to Taskora home
        </Link>
      </div>
      <div className="border-t border-line p-1.5">
        <Link
          href="/"
          onClick={onCloseMenu}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-muted-ink transition hover:bg-cloud hover:text-ink focus-visible:bg-cloud focus-visible:outline-none"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign out
        </Link>
      </div>
    </div>
  );
}

export function AppsMenu({
  onSelectView,
  onTogglePanel,
  onClose,
}: {
  onSelectView: (view: ViewMode) => void;
  onTogglePanel: (panel: 'chat' | 'brain') => void;
  onClose: () => void;
}) {
  const items: Array<{ label: string; icon: typeof List; run: () => void }> = [
    { label: 'List view', icon: List, run: () => onSelectView('list') },
    { label: 'Board view', icon: LayoutGrid, run: () => onSelectView('board') },
    { label: 'Overview', icon: Sparkles, run: () => onSelectView('overview') },
    { label: 'Team chat', icon: MessageSquare, run: () => onTogglePanel('chat') },
    { label: 'Taskora Brain', icon: Brain, run: () => onTogglePanel('brain') },
  ];
  return (
    <div
      role="dialog"
      aria-label="Apps and quick views"
      className="animate-pop fixed bottom-5 left-[80px] z-40 w-[230px] overflow-hidden rounded-2xl border border-line bg-white p-1.5 shadow-[0_24px_60px_-24px_rgba(32,32,32,0.4)]"
    >
      <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
        Quick views
      </p>
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={() => {
            item.run();
            onClose();
          }}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-ink transition hover:bg-cloud focus-visible:bg-cloud focus-visible:outline-none"
        >
          <item.icon className="h-4 w-4 text-muted-ink" aria-hidden="true" />
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function TopBar({
  search,
  onSearchChange,
  searchInputRef,
  rightPanel,
  onTogglePanel,
  openMenu,
  onToggleMenu,
  onCloseMenu,
  onOpenSidebar,
  notifications,
  onNotificationClick,
  onMyTasks,
  onClearFilters,
}: TopBarProps) {
  return (
    <header className="flex h-[60px] shrink-0 items-center gap-2 px-3 sm:gap-3 sm:px-4">
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-ink transition hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
        <Link
          href="/"
          aria-label="Taskora home"
          title="Back to Taskora home"
          className="flex h-9 items-center gap-2 rounded-[10px] border border-line bg-white px-2 text-ink shadow-sm transition hover:border-[#d7d7d7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:px-2.5"
        >
          <LogoMark className="h-5 w-5" />
          <span className="hidden text-[13px] font-bold tracking-[-0.02em] sm:inline">
            Taskora Inc.
          </span>
          <ChevronDown className="hidden h-3.5 w-3.5 text-faint sm:block" aria-hidden="true" />
        </Link>
      </div>

      <div className="mx-auto flex min-w-0 flex-1 justify-center px-0.5 sm:px-2">
        <div className="relative flex w-full max-w-[520px] items-center">
          <Search
            className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-faint"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search tasks..."
            aria-label="Search tasks"
            className="h-9 w-full rounded-full border border-line bg-white pl-9 pr-14 text-[13px] text-ink shadow-sm outline-none transition placeholder:text-faint focus:border-brand/60 focus:ring-2 focus:ring-brand/15 [&::-webkit-search-cancel-button]:hidden"
          />
          {search ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-faint transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-2.5 hidden rounded-md border border-line bg-cloud px-1.5 py-0.5 font-ui text-[10px] font-semibold text-faint sm:block">
              Ctrl K
            </kbd>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
        <button
          type="button"
          onClick={() => onTogglePanel('brain')}
          aria-label="Toggle Brain panel"
          aria-pressed={rightPanel === 'brain'}
          title="Taskora Brain"
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
            rightPanel === 'brain'
              ? 'border-brand/40 bg-brand-soft text-brand-deep'
              : 'border-line bg-white text-muted-ink hover:text-brand-deep'
          }`}
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => onToggleMenu('notifications')}
            aria-label="Notifications"
            aria-expanded={openMenu === 'notifications'}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-muted-ink transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            {notifications.length > 0 && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#fa24ce] ring-2 ring-white" />
            )}
          </button>
          {openMenu === 'notifications' && (
            <NotificationsPopover
              notifications={notifications}
              onNotificationClick={onNotificationClick}
            />
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => onToggleMenu('avatar')}
            aria-label="Account menu"
            aria-expanded={openMenu === 'avatar'}
            className="flex h-9 items-center gap-1 rounded-full p-0.5 pr-0.5 text-muted-ink transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:pr-1.5"
          >
            <span className="relative inline-flex">
              <Avatar name="Dev Bera" size="md" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#1ed760]" />
            </span>
            <ChevronDown className="hidden h-3.5 w-3.5 sm:block" aria-hidden="true" />
          </button>
          {openMenu === 'avatar' && (
            <AccountPopover
              onMyTasks={onMyTasks}
              onClearFilters={onClearFilters}
              onCloseMenu={onCloseMenu}
            />
          )}
        </div>
      </div>
    </header>
  );
}

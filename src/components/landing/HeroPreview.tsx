'use client';

import { useState } from 'react';
import {
  Bell,
  Brain,
  Check,
  CircleDashed,
  Clock,
  Flag,
  Hash,
  Home,
  LayoutGrid,
  List,
  MessageSquare,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import { LogoMark } from '@/components/brand/Logo';

type PreviewTab = 'list' | 'board';

const PREVIEW_GROUPS: Array<{
  key: 'in-progress' | 'open';
  label: string;
  pillClass: string;
  iconClass: string;
  tasks: Array<{
    title: string;
    assignee: string;
    initials: string;
    avatarBg: string;
    due: string;
    priority: 'Normal' | 'High' | 'Low';
    priorityColor: string;
  }>;
}> = [
  {
    key: 'in-progress',
    label: 'In Progress',
    pillClass: 'bg-[#1090ff] text-white',
    iconClass: 'text-[#1090ff]',
    tasks: [
      {
        title: 'Confirm the launch date',
        assignee: 'Maya Chen',
        initials: 'MC',
        avatarBg: '#0091ff',
        due: 'Jan 9',
        priority: 'Normal',
        priorityColor: '#0091ff',
      },
      {
        title: 'Write the launch announcement',
        assignee: 'Priya Shah',
        initials: 'PS',
        avatarBg: '#fc6d7b',
        due: 'Jan 5',
        priority: 'High',
        priorityColor: '#fd9a46',
      },
    ],
  },
  {
    key: 'open',
    label: 'Open',
    pillClass: 'bg-[#e8e8e8] text-[#646464]',
    iconClass: 'text-[#9a9aa3]',
    tasks: [
      {
        title: 'Send the launch update',
        assignee: 'Dev Bera',
        initials: 'DB',
        avatarBg: '#6647f0',
        due: 'Jan 23',
        priority: 'Low',
        priorityColor: '#8f8f8f',
      },
      {
        title: 'Finish screens before launch',
        assignee: 'Alex Morgan',
        initials: 'AM',
        avatarBg: '#1ea672',
        due: 'Jan 3',
        priority: 'Normal',
        priorityColor: '#0091ff',
      },
    ],
  },
];

const BOARD_COLUMNS = [
  {
    label: 'Open',
    pillClass: 'bg-[#ececec] text-[#4a4a4a]',
    cards: ['Send the launch update', 'Finish screens before launch'],
  },
  {
    label: 'In Progress',
    pillClass: 'bg-[#1090ff] text-white',
    cards: ['Confirm the launch date', 'Write the launch announcement'],
  },
  {
    label: 'Done',
    pillClass: 'bg-[#1ea672] text-white',
    cards: ['Lock the pricing page', 'Approve launch scope'],
  },
];

function RailItem({
  label,
  icon,
  active,
}: {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
}) {
  return (
    <div
      className={`flex w-full flex-col items-center gap-1 rounded-xl py-1.5 text-[9px] font-bold ${
        active ? 'text-white' : 'text-white/65'
      }`}
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full ${
          active
            ? 'bg-[radial-gradient(circle_at_30%_20%,#fa24ce_0%,#7b68ee_55%,#5f48ea_100%)] text-white shadow-[0_0_18px_rgba(250,36,206,0.55)]'
            : 'text-white/75'
        }`}
      >
        {icon}
      </span>
      {label}
    </div>
  );
}

export function HeroPreview() {
  const [tab, setTab] = useState<PreviewTab>('list');

  return (
    <div className="relative" aria-label="Taskora workspace preview">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-10 h-64 w-64 rounded-full bg-gradient-to-br from-[#fa24ce]/25 to-[#7b68ee]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-gradient-to-br from-[#0091ff]/20 to-[#4fb9fa]/5 blur-3xl"
      />

      <div className="relative rounded-[24px] border border-line bg-white p-2 shadow-[0_36px_100px_-36px_rgba(32,32,32,0.35)] sm:p-3">
        <div className="rounded-[18px] bg-[#f7f7f8] p-3 sm:p-4">
          {/* Top bar */}
          <div className="flex items-center gap-3 pb-3">
            <div className="flex items-center gap-2 rounded-[10px] border border-line/70 bg-white px-2.5 py-1.5 shadow-sm">
              <LogoMark className="h-5 w-5" />
              <span className="text-[13px] font-bold tracking-[-0.02em] text-ink">
                Taskora Inc.
              </span>
            </div>

            <div className="mx-auto hidden w-full max-w-[320px] items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] text-faint shadow-sm md:flex">
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="flex-1">Search</span>
              <kbd className="rounded border border-line bg-cloud px-1 text-[10px] font-medium text-muted-ink">
                ⌘K
              </kbd>
              <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            </div>

            <div className="ml-auto flex items-center gap-1.5 md:ml-0">
              <span className="hidden h-8 w-8 items-center justify-center rounded-full border border-line bg-white text-muted-ink sm:flex">
                <Bell className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#6647f0] to-[#0091ff] text-[11px] font-bold text-white">
                DB
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#f7f7f8] bg-[#1ed760]" />
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            {/* Dark icon rail */}
            <div className="hidden w-[58px] shrink-0 flex-col items-center gap-1 rounded-2xl bg-[#0f0f10] px-1 py-3 text-white sm:flex">
              <RailItem label="Home" icon={<Home className="h-4 w-4" />} active />
              <RailItem label="Spaces" icon={<LayoutGrid className="h-4 w-4" />} />
              <RailItem label="Chat" icon={<MessageSquare className="h-4 w-4" />} />
              <RailItem label="Brain" icon={<Brain className="h-4 w-4" />} />
              <div className="mt-3 flex w-full flex-col items-center gap-1 rounded-xl py-1.5 text-[9px] font-bold text-white/65">
                <span className="grid h-8 w-8 grid-cols-2 gap-0.5 rounded-lg p-1.5">
                  <span className="rounded-[3px] bg-[#fc6d7b]" />
                  <span className="rounded-[3px] bg-[#ffba1a]" />
                  <span className="rounded-[3px] bg-[#7b68ee]" />
                  <span className="rounded-[3px] bg-[#0091ff]" />
                </span>
                Apps
              </div>
            </div>

            {/* Main panel */}
            <div className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-line bg-white">
              <div className="flex items-center justify-between px-4 pt-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-[#fa24ce] via-[#7b68ee] to-[#0091ff] text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[14px] font-bold tracking-[-0.02em] text-ink">
                    Q1 Launch
                  </span>
                  <span className="text-faint">⌄</span>
                </div>
                <MoreHorizontal className="h-4 w-4 text-faint" aria-hidden="true" />
              </div>

              <div className="mt-2 flex items-center gap-1 border-b border-line px-4 text-[12px] font-semibold">
                <button
                  type="button"
                  onClick={() => setTab('list')}
                  aria-pressed={tab === 'list'}
                  className={`flex items-center gap-1.5 border-b-2 px-1 pb-2 transition ${
                    tab === 'list'
                      ? 'border-ink text-ink'
                      : 'border-transparent text-muted-ink hover:text-ink'
                  }`}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  List
                </button>
                <button
                  type="button"
                  onClick={() => setTab('board')}
                  aria-pressed={tab === 'board'}
                  className={`flex items-center gap-1.5 border-b-2 px-2 pb-2 transition ${
                    tab === 'board'
                      ? 'border-ink text-ink'
                      : 'border-transparent text-muted-ink hover:text-ink'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  Board
                </button>
                <span className="ml-1 hidden items-center gap-1 px-2 pb-2 text-muted-ink sm:inline-flex">
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  View
                </span>
              </div>

              {tab === 'list' ? (
                <div className="min-h-[252px]">
                  <div className="hidden grid-cols-[minmax(0,1fr)_84px_92px] px-4 py-2 text-[11px] text-faint sm:grid">
                    <span>Name</span>
                    <span>Due</span>
                    <span>Priority</span>
                  </div>
                  {PREVIEW_GROUPS.map((group) => (
                    <div key={group.key} className="border-t border-[#f3f3f3] first:border-t-0">
                      <div className="flex items-center gap-2 px-4 pb-1 pt-2.5">
                        <span className="text-[10px] text-faint">⌄</span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold ${group.pillClass}`}
                        >
                          {group.key === 'in-progress' ? (
                            <Clock className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <CircleDashed className="h-3 w-3" aria-hidden="true" />
                          )}
                          {group.label}
                        </span>
                        <span className="text-[11px] text-faint">{group.tasks.length}</span>
                      </div>
                      {group.tasks.map((task) => (
                        <div
                          key={task.title}
                          className="flex items-center gap-2 border-b border-[#f6f6f6] px-4 py-2.5 last:border-b-0"
                        >
                          {group.key === 'in-progress' ? (
                            <Clock className={`h-3.5 w-3.5 shrink-0 ${group.iconClass}`} aria-hidden="true" />
                          ) : (
                            <CircleDashed className={`h-3.5 w-3.5 shrink-0 ${group.iconClass}`} aria-hidden="true" />
                          )}
                          <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink">
                            {task.title}
                          </span>
                          <span
                            className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white sm:flex"
                            style={{ backgroundColor: task.avatarBg }}
                            title={task.assignee}
                          >
                            {task.initials}
                          </span>
                          <span className="hidden w-[52px] shrink-0 text-[12px] text-muted-ink sm:block">
                            {task.due}
                          </span>
                          <span className="hidden w-[72px] shrink-0 items-center gap-1.5 text-[12px] font-medium text-muted-ink sm:flex">
                            <Flag
                              className="h-3 w-3"
                              style={{ color: task.priorityColor, fill: task.priorityColor }}
                              aria-hidden="true"
                            />
                            {task.priority}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid min-h-[252px] grid-cols-3 gap-2 p-3">
                  {BOARD_COLUMNS.map((column) => (
                    <div key={column.label} className="rounded-xl bg-[#f7f7f8] p-2">
                      <div className="mb-2 flex items-center justify-between gap-1 px-1">
                        <span
                          className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${column.pillClass}`}
                        >
                          {column.label}
                        </span>
                        <span className="text-[10px] text-faint">{column.cards.length}</span>
                      </div>
                      <div className="space-y-1.5">
                        {column.cards.map((card) => (
                          <div
                            key={card}
                            className="rounded-lg border border-line bg-white p-2 text-[11px] font-medium leading-snug text-ink shadow-sm"
                          >
                            {card}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Chat panel */}
            <div className="hidden w-[215px] shrink-0 flex-col overflow-hidden rounded-2xl border border-line bg-white lg:flex xl:w-[250px]">
              <div className="flex items-center justify-between border-b border-[#f1f1f1] px-3.5 py-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-brand text-white">
                    <Hash className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="text-[13px] font-semibold tracking-[-0.01em] text-ink">
                    launch-plan
                  </span>
                </div>
                <MoreHorizontal className="h-4 w-4 text-faint" aria-hidden="true" />
              </div>
              <div className="flex-1 space-y-3 p-3.5 text-[12px] leading-relaxed">
                {[
                  { initials: 'MC', bg: '#0091ff', name: 'Maya', time: '9:02', text: 'Hero preview is looking sharp — ready to ship.' },
                  { initials: 'AM', bg: '#1ea672', name: 'Alex', time: '9:08', text: 'Landing copy is ready for review.' },
                  { initials: 'PS', bg: '#fc6d7b', name: 'Priya', time: '9:14', text: 'Sharing the launch checklist shortly.' },
                ].map((message) => (
                  <div key={message.initials} className="flex gap-2">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white"
                      style={{ backgroundColor: message.bg }}
                    >
                      {message.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-faint">
                        <span className="font-semibold text-ink">{message.name}</span>{' '}
                        {message.time}
                      </p>
                      <p className="mt-0.5 text-muted-ink">{message.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="m-3 mt-0 rounded-lg bg-cloud px-3 py-2 text-[11px] text-faint">
                Write to launch-plan
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

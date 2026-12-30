'use client';

import {
  Brain,
  Home,
  LayoutGrid,
  MessageSquare,
} from 'lucide-react';
import type { MenuId, RightPanel } from './types';

interface IconRailProps {
  activeBoardId: string;
  rightPanel: RightPanel;
  openMenu: MenuId;
  onGoHome: () => void;
  onOpenSpaces: () => void;
  onTogglePanel: (panel: 'chat' | 'brain') => void;
  onToggleApps: () => void;
}

function RailButton({
  label,
  icon,
  active,
  glowing,
  onClick,
  expanded,
}: {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  glowing?: boolean;
  onClick: () => void;
  expanded?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      aria-expanded={expanded}
      className="group flex w-full flex-col items-center gap-1 rounded-xl py-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
          active
            ? glowing
              ? 'bg-[radial-gradient(circle_at_30%_20%,#fa24ce_0%,#7b68ee_55%,#5f48ea_100%)] text-white shadow-[0_0_20px_rgba(250,36,206,0.55)]'
              : 'bg-white/15 text-white'
            : 'text-white/70 group-hover:bg-white/10 group-hover:text-white'
        }`}
      >
        {icon}
      </span>
      <span
        className={`text-[10px] font-bold leading-none ${
          active ? 'text-white' : 'text-white/60 group-hover:text-white/90'
        }`}
      >
        {label}
      </span>
    </button>
  );
}

export function IconRail({
  activeBoardId,
  rightPanel,
  openMenu,
  onGoHome,
  onOpenSpaces,
  onTogglePanel,
  onToggleApps,
}: IconRailProps) {
  return (
    <nav
      aria-label="Workspace navigation"
      className="hidden w-[64px] shrink-0 flex-col items-center gap-1 rounded-[20px] bg-[#0f0f10] px-1.5 py-3 md:flex"
    >
      <RailButton
        label="Home"
        icon={<Home className="h-[18px] w-[18px]" aria-hidden="true" />}
        active={activeBoardId === 'all' && rightPanel === null}
        glowing
        onClick={onGoHome}
      />
      <RailButton
        label="Spaces"
        icon={<LayoutGrid className="h-[18px] w-[18px]" aria-hidden="true" />}
        active={activeBoardId !== 'all' && rightPanel === null}
        onClick={onOpenSpaces}
      />
      <RailButton
        label="Chat"
        icon={<MessageSquare className="h-[18px] w-[18px]" aria-hidden="true" />}
        active={rightPanel === 'chat'}
        onClick={() => onTogglePanel('chat')}
      />
      <RailButton
        label="Brain"
        icon={<Brain className="h-[18px] w-[18px]" aria-hidden="true" />}
        active={rightPanel === 'brain'}
        glowing
        onClick={() => onTogglePanel('brain')}
      />
      <RailButton
        label="Apps"
        icon={
          <span className="grid h-[18px] w-[18px] grid-cols-2 gap-[2px]">
            <span className="rounded-[3px] bg-[#fc6d7b]" />
            <span className="rounded-[3px] bg-[#ffba1a]" />
            <span className="rounded-[3px] bg-[#7b68ee]" />
            <span className="rounded-[3px] bg-[#0091ff]" />
          </span>
        }
        active={openMenu === 'apps'}
        expanded={openMenu === 'apps'}
        onClick={onToggleApps}
      />
    </nav>
  );
}

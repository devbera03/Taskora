import {
  CircleCheck,
  CircleDashed,
  Clock,
  Flag,
} from 'lucide-react';
import {
  PRIORITY_META,
  STATUS_META,
  avatarColor,
  avatarInitials,
  formatDueDate,
  type DueTone,
  type TaskPriority,
  type TaskStatus,
} from '@/lib/task-utils';

export function StatusPill({
  status,
  className = '',
}: {
  status: TaskStatus;
  className?: string;
}) {
  const meta = STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold leading-none ${meta.pillClass} ${className}`}
    >
      {status === 'done' ? (
        <CircleCheck className="h-3 w-3" aria-hidden="true" />
      ) : status === 'in-progress' ? (
        <Clock className="h-3 w-3" aria-hidden="true" />
      ) : (
        <CircleDashed className="h-3 w-3" aria-hidden="true" />
      )}
      {meta.label}
    </span>
  );
}

export function StatusIcon({
  status,
  className = 'h-4 w-4',
}: {
  status: TaskStatus;
  className?: string;
}) {
  if (status === 'done') {
    return <CircleCheck className={`${className} text-[#1ea672]`} aria-hidden="true" />;
  }
  if (status === 'in-progress') {
    return <Clock className={`${className} text-[#1090ff]`} aria-hidden="true" />;
  }
  return <CircleDashed className={`${className} text-[#a0a0a8]`} aria-hidden="true" />;
}

export function PriorityBadge({
  priority,
  showLabel = true,
  className = '',
}: {
  priority: TaskPriority;
  showLabel?: boolean;
  className?: string;
}) {
  const meta = PRIORITY_META[priority];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-ink ${className}`}
      title={`Priority: ${meta.label}`}
    >
      <Flag
        className="h-3.5 w-3.5 shrink-0"
        style={{ color: meta.color, fill: meta.color }}
        aria-hidden="true"
      />
      {showLabel && <span>{meta.label}</span>}
    </span>
  );
}

const AVATAR_SIZES = {
  xs: 'h-5 w-5 text-[8px]',
  sm: 'h-6 w-6 text-[9px]',
  md: 'h-7 w-7 text-[10px]',
  lg: 'h-9 w-9 text-[12px]',
};

export function Avatar({
  name,
  size = 'sm',
  className = '',
}: {
  name: string;
  size?: keyof typeof AVATAR_SIZES;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={name}
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white ring-2 ring-white ${AVATAR_SIZES[size]} ${className}`}
      style={{ backgroundColor: avatarColor(name) }}
    >
      {avatarInitials(name)}
    </span>
  );
}

const DUE_TONE_CLASS: Record<DueTone, string> = {
  none: 'text-faint',
  normal: 'text-muted-ink',
  soon: 'text-[#b8610f]',
  today: 'text-[#c2410c] font-semibold',
  overdue: 'text-[#c62a2f] font-semibold',
};

export function DueDate({
  dueDate,
  today,
  className = '',
}: {
  dueDate: string | null | undefined;
  today?: Date;
  className?: string;
}) {
  const info = formatDueDate(dueDate, today);
  if (info.tone === 'none') {
    return <span className={`text-[12px] text-faint ${className}`}>—</span>;
  }
  const suffix =
    info.tone === 'overdue'
      ? ' (overdue)'
      : info.tone === 'today'
        ? ' (today)'
        : '';
  return (
    <span
      className={`text-[12px] ${DUE_TONE_CLASS[info.tone]} ${className}`}
      title={`Due ${info.label}${suffix}`}
    >
      {info.label}
    </span>
  );
}

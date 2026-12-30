import Link from 'next/link';
import { cn } from '@/lib/utils';

export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient
          id="taskora-mark-gradient"
          x1="3"
          y1="29"
          x2="29"
          y2="3"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FA24CE" />
          <stop offset="0.48" stopColor="#7B68EE" />
          <stop offset="1" stopColor="#0091FF" />
        </linearGradient>
      </defs>
      <path
        d="M16 3.2c.95 0 1.75.36 2.42.93l10.2 8.65c.64.54.72 1.5.18 2.14l-1.9 2.24c-.54.64-1.5.72-2.14.18L16 10.78l-8.76 6.56c-.64.54-1.6.46-2.14-.18l-1.9-2.24a1.52 1.52 0 0 1 .18-2.14l10.2-8.65A3.5 3.5 0 0 1 16 3.2Z"
        fill="url(#taskora-mark-gradient)"
      />
      <path
        d="M16 15.3c.95 0 1.75.36 2.42.93l7.9 6.7c.96.8 1.07 2.22.24 3.16l-1.2 1.36c-.83.94-2.27 1.03-3.22.2L16 22.6l-6.14 5.05c-.95.83-2.39.74-3.22-.2l-1.2-1.36a2.3 2.3 0 0 1 .24-3.16l7.9-6.7A3.5 3.5 0 0 1 16 15.3Z"
        fill="url(#taskora-mark-gradient)"
        opacity="0.82"
      />
    </svg>
  );
}

export function Logo({
  href = '/',
  className,
  markClassName = 'h-7 w-7',
  wordmarkClassName = 'text-[22px]',
}: {
  href?: string;
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40',
        className
      )}
      aria-label="Taskora home"
    >
      <LogoMark className={markClassName} />
      <span
        className={cn(
          'font-display font-extrabold tracking-[-0.045em] text-ink',
          wordmarkClassName
        )}
      >
        Taskora
      </span>
    </Link>
  );
}

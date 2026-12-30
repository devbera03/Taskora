import { cn } from '../lib/utils';

export function Header() {
  return (
    <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-foreground">Taskora</span>
        </div>

        <button
          className="md:hidden p-2 rounded-md hover:bg-border/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Open sidebar"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
          >
            <path
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
import { useBoardsQuery } from '@/react-query/hooks';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export function Sidebar({ initialBoard = 'backlog' }: { initialBoard?: string }) {
  const { data: boardsData, isLoading } = useBoardsQuery();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const [activeBoard, setActiveBoard] = useState<'backlog' | 'in-progress' | 'done'>(
    initialBoard as 'backlog' | 'in-progress' | 'done'
  );

  // Get boards data safely
  const boardList = boardsData?.boards || [];

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm transform translate-x-full md:translate-x-0 transition-transform duration-300 ease-in-out md:duration-200">
      <div className="flex min-h-screen flex-col">
        {/* Mobile hamburger */}
        <button
          onClick={toggleSidebar}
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

        {/* Sidebar content */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          {/* Header */}
          <div className="border-b border-border/50 px-4 py-3">
            <h2 className="text-xl font-bold text-foreground">Taskora</h2>
          </div>

          {/* Board list */}
          {isLoading ? (
            <p className="p-4">Loading boards...</p>
          ) : boardList.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No boards yet"
              description="Create your first board to get started"
              hasButton
              buttonLabel="Create Board"
              onButtonClick={() => navigate('/boards/create')}
            />
          ) : (
            <nav className="flex-1 space-y-1 px-4">
              {boardList.map((board) => (
                <button
                  key={board.id}
                  onClick={() => {
                    setActiveBoard(board.status as any);
                    toggleSidebar();
                  }}
                  className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${activeBoard === board.status ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-border/20'}`}
                  aria-current={activeBoard === board.status ? 'page' : 'false'}
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    fill="none"
                  >
                    <path
                      d="M3 4h18M3 12h18M3 20h16"
                    />
                  </svg>
                  <span>{board.name}</span>
                </button>
              ))}
            </nav>
          )}

          {/* Close button for mobile */}
          {isOpen && (
            <button
              onClick={toggleSidebar}
              className="mt-2 p-2 rounded-md hover:bg-border/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring absolute right-3 top-3"
              aria-label="Close sidebar"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
              >
                <path d="M6 18L18 6M18 18L6 6" />
              </svg>
            </button>
          )}
        </div>
    </div>
  );
}
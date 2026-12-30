# Ticket: 002 - Task List Display with Filtering

## Problem Statement
Users need to see a list of tasks organized by status (backlog, in-progress, done) with filtering by priority and search capability. The list must react to board context changes and reflect the current board's task set.

## User Stories
1. As a user, I want to see tasks listed under each status column (backlog, in-progress, done), so that I can track work progress.
2. As a user, I want to filter tasks by priority (low, medium, high, urgent), so that I can focus on important work.
3. As a user, I want tasks to update when I switch boards, so that I always see the right tasks.
4. As a user, I want to see tasks ordered by their `order` field, so that drag-and-drop reordering is reflected.

## Implementation Decisions (from Spec)
- **Data fetching**: React Query `useQuery('/api/tasks')` with `refetchInterval` for live updates
- **Board context**: Sidebar toggles `activeBoard` → affects `GET /api/boards/[id]/tasks`
- **Status filtering**: UI conditionals based on fixed global statuses `backlog | in-progress | done`
- **Priority filtering**: `Task.priority` enum values `low | medium | high | urgent`
- **Ordering**: `tasks ordered by order ASC` — sequential integers (0, 1, 2, 3…)
- **Pagination**: Offset-based `?page=1&limit=20` with cap at 100
- **Canonical term**: `Task`; statuses are fixed globally (all boards share same three)

## Acceptance Criteria
- [ ] Task list renders with tasks grouped by status column (backlog, in-progress, done)
- [ ] Tasks within each column are ordered by `order` field (ascending)
- [ ] Priority filter dropdown filters the task list correctly
- [ ] Switching boards via sidebar updates the task list
- [ ] Empty state with Lucide icon displays when no tasks exist for current board
- [ ] Pagination works at > 20 tasks (page 2, page 3, etc.)
- [ ] React Query refetches after task creation/update/delete

## Test Decisions
- Vitest: `useQuery('/api/tasks')` returns tasks ordered by `order`
- Vitest: priority filter reduces task list to matching priority tasks
- Playwright: switch board, verify task list changes; create new task, verify it appears

## Out of Scope
- Infinite scroll / cursor-based pagination (offset-based only)
- Search by title/text (beyond priority filter scope for MVP)

## Definition of Done
- `npm run build` compiles cleanly
- Vitest tests pass
- Code review approved
- Feature verified at `localhost:3000` across boards
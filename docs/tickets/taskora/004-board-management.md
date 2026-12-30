# Ticket: 004 - Board Creation and Management

## Problem Statement
Users need to create, organize, and switch between boards. Each board organizes tasks into status columns (backlog, in-progress, done). Boards have a name and color for visual identification.

## User Stories
1. As a user, I want to create a new board with a name and color, so that I can organize work by project or context.
2. As a user, I want to see a list of my boards, so that I can switch between them.
3. As a user, I want to delete/archive a board, so that I can remove boards I no longer need.
4. As a user, I want the tasks to stay associated with their board when I switch, so that work is not lost.

## Implementation Decisions (from Spec)
- **API**: `GET /api/boards` — list all boards; `POST /api/boards` — create new board
- **Board model**: `Board` with `name`, `color` (default `#3b82f6`), `order`
- **Task-Board relation**: `Task.board: Board?` — single board assignment per task (Decision 8)
- **Sidebar**: Board navigation sidebar with `setActiveBoard` state
- **Header**: App branding "Taskora" — replaces all ClickUp text
- **Kanban columns**: Hardcoded backlog → in-progress → done, filtered by `Task.status` (Decision 20)
- **Canonical term**: `Board`; fixed global statuses `backlog | in-progress | done` apply to all boards (Decision 17)

## Acceptance Criteria
- [ ] User can create a new board via form with name and color selection
- [ ] Board appears in the sidebar board list
- [ ] Switching boards via sidebar filters the task list to that board's tasks
- [ ] Board color is reflected in UI (e.g., column header, badge)
- [ ] Deleting a board removes it from the list and reassigns its tasks (or archives them)
- [ ] Empty state with Lucide icon displays when no boards exist

## Test Decisions
- Vitest: `POST /api/boards` creates board and returns board JSON
- Vitest: `GET /api/boards` returns list of boards
- Playwright: create new board, switch to it, verify task list is filtered to that board's tasks

## Out of Scope
- Nested board hierarchies (boards are flat for MVP)
- Board permissions/role-based access (all users can create/see all boards initially)

## Definition of Done
- `npm run build` compiles cleanly
- Vitest tests pass
- Code review approved
- Feature verified at `localhost:3000`
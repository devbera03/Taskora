# Ticket: 003 - Drag-and-Drop Task Reordering

## Problem Statement
Users need to drag and drop tasks to reorder them within a status column. The reorder must update the `Task.order` field via the API and reflect immediately in the UI via React Query refetch.

## User Stories
1. As a user, I want to drag a task and drop it at a different position in the column, so that I can prioritize my workflow.
2. As a user, I want the task's position to update immediately after I drop it, so that the order is always current.
3. As a user, I want the reorder to work even if I make a mistake, so that I can refresh and start over.

## Implementation Decisions (from Spec)
- **DnD library**: `@dnd-kit/core` with `SortableContext` + `useSortable`
- **Reorder trigger**: `onSortUpdate` → `PUT /api/tasks/[id]` with `boardId` and new `order` value
- **Order type**: Sequential integers (0, 1, 2, 3…) — server recalculates all items' order after each sort
- **Atomic move**: Single `PUT /api/tasks/[id]` with `boardId` field — removes from old board, adds to new board in one call (Decision 7)
- **Server-side recalculation**: After sort update, server reorders all tasks in the board to maintain sequential integers
- **Fallback**: Keyboard reorder buttons (move up/down) for non-DnD devices or when DnD is unavailable
- **Canonical term**: `Task`; `order` field is `Int` with default(0)

## Acceptance Criteria
- [ ] User can drag a task within a status column and drop it at a new position
- [ ] After drop, task appears at the new position immediately
- [ ] `Task.order` values remain sequential integers (0, 1, 2, 3…) after multiple reorders
- [ ] After reorder, React Query refetches tasks and UI reflects new order
- [ ] `PUT /api/tasks/[id]` is called with `boardId` and updated order data
- [ ] Keyboard fallback: up/down arrows move task one position
- [ ] DnD disabled gracefully when `prefers-reduced-motion` is active (animations disabled, but DnD logic still works for position update)

## Test Decisions
- Vitest: `onSortUpdate` handler calls `PUT /api/tasks/[id]` with correct `boardId` and new `order`
- Vitest: after PUT, tasks query refetches and items are in new order
- Playwright: drag task from position 1 to position 3, verify new order in UI
- Playwright: keyboard arrows move task up/down one position

## Out of Scope
- Cross-board drag-and-drop (moving task from one board to another — covered in Ticket 007: Board moves via single PUT)
- Complex density-scaled `order` floats (sequential integers only)

## Definition of Done
- `npm run build` compiles cleanly
- Vitest tests pass
- Code review approved
- Feature verified at `localhost:3000` — drag task, drop, verify order
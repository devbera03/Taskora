# Ticket: 009 - Empty States with Lucide Icons

## Problem Statement
When the app has no data (no tasks, no boards, no comments), empty states should display a Lucide icon + brief instructional text. This keeps the UI feeling complete and intentional rather than blank.

## User Stories
1. As a user, I want to see an icon and message when there are no tasks in a board, so that I understand the app state.
2. As a user, I want to see an empty state when no boards exist, so that I know how to get started.
3. As a user, I want empty states to be consistent with the app's visual language, so that the UI feels cohesive.

## Implementation Decisions (from Spec)
- **Icon library**: Lucide React — same pipeline as all other icons in the app
- **Empty state structure**: `<div className="text-center py-12"><LucideIcon className="h-12 w-12 text-muted-foreground" /><p className="mt-4 text-muted-foreground">No tasks yet</p></div>`
- **Placement**: Empty states rendered within Kanban columns, board sidebar, comment sections, attachment areas
- **Color**: `text-muted-foreground` (from design tokens: `#6b7280`) — secondary text color, consistent with app palette
- **Canonical term**: `EmptyState`; component pattern documented for reuse across the codebase

## Acceptance Criteria
- [ ] Empty state displays when a Kanban column has no tasks (backlog column on new board)
- [ ] Empty state displays when no boards exist in the sidebar
- [ ] Empty state displays when no comments exist on a task
- [ ] Empty state displays when no attachments exist on a task
- [ ] Lucide icon is used (imported from `lucide-react`, e.g., `Trash2`, `Plus`, `MessageCircle`)
- [ ] Empty state text is clear and instructional
- [ ] Empty state is keyboard-accessible (focus-visible ring, reachable via Tab)

## Test Decisions
- Vitest: render TaskList component with no tasks → Lucide icon + "No tasks yet" displays
- Vitest: render BoardSidebar with no boards → Lucide icon + "No boards yet" displays
- Playwright: verify empty state Lucide icon is present and has appropriate `aria-label`

## Out of Scope
- Custom SVG illustrations (Lucide icons only)
- Animated empty states (reduced-motion may apply, but base animation is out of scope for MVP)

## Definition of Done
- `npm run build` compiles cleanly
- Vitest tests pass
- Code review approved
- Feature verified at `localhost:3000` — navigate to empty board, verify icon + text
# Ticket 004 — Views, task composer & task detail drawer

**Blocked by:** 002, 003

## Scope
- `components/workspace/ListView.tsx`: grouped by status, status pills, rows (title, assignee, due, priority flag, activity counts), cycle-status, delete, add-row, collapse groups, column header.
- `components/workspace/BoardView.tsx` (TaskList): dnd-kit columns/cards with ClickUp card content, add per column, delete, move controls fallback.
- `components/workspace/OverviewView.tsx`: stat cards, status/priority breakdowns, completion bar.
- `components/workspace/TaskComposer.tsx`: modal wrapping `TaskForm` with status/board preselect.
- `components/workspace/TaskDetailDrawer.tsx`: editable title/description, field selects, comments & attachments tabs, delete.
- Replace old `TaskoraApp/TaskList/TaskDetail`, old header/sidebar/breadcrumbs; update component tests.

## Verification
- Playwright: create from toolbar and from group; open detail; edit title/status/priority; comment; upload; delete; DnD move in Board; filters/sort/search; Overview updates.

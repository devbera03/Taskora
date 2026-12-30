# Ticket 002 — Data enrichment & pure helpers (TDD)

**Blocked by:** none
**Blocks:** 003, 004, 005

## Scope
- `src/lib/task-types.ts`: shared types/constants (`Task` + `assignee` + optional counts, `Board` + `taskCount`, `Comment`, `Attachment`, inputs).
- `src/lib/store.ts`: richer seed (3 spaces, 14 tasks w/ relative due dates, assignees, comments), normalize legacy rows, `TaskWithMeta` counts, `board.taskCount`, default board color, `assignee` create/update.
- API routes: POST/PATCH tasks accept `assignee`; board default color.
- `src/react-query/hooks.ts`: re-export types from `task-types`, re-export Task hooks; comment/upload mutations invalidate `['tasks']`.
- `src/lib/task-utils.ts` + `src/lib/task-utils.test.ts` (written first).
- `src/lib/insights.ts` + `src/lib/insights.test.ts` (written first).
- Update `src/components/tasks/TaskForm.tsx` (status/assignee/onCancel) keeping existing tests green.

## Verification
- Vitest suites fail before implementation, pass after.
- `GET /api/tasks` returns counts + assignee; `PATCH` accepts assignee; `POST /api/boards` defaults to `#7b68ee`.

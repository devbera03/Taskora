# Ticket: 005 - Task Comments

## Problem Statement
Users need to add comments to a task and view existing comments. Comments support threaded discussion on work items.

## User Stories
1. As a user, I want to add a comment to a task, so that I can collaborate with teammates on the work item.
2. As a user, I want to see existing comments on a task, so that I can read the discussion history.
3. As a user, I want to add new comments and see them appear immediately, so that collaboration is real-time.

## Implementation Decisions (from Spec)
- **API**: `POST /api/tasks/[id]/comments` — add comment to task
- **Comment model**: `Comment` with `text` (simple text), `createdAt`, `user` (assignee), `task`
- **React Query**: `useQuery('/api/tasks')` includes comments in task data (or separate `GET /api/comments/[taskId]`)
- **Form state**: React Hook Form + Zod for comment text validation (minimum length)
- **Canonical term**: `Comment`; maps to the `Comment` Prisma model; not to be confused with "issue" or "ticket"

## Acceptance Criteria
- [ ] User can type a comment in a form and submit it
- [ ] Submitted comment appears at the top of the comment list immediately
- [ ] Existing comments are displayed below the form
- [ ] Comment includes author identifier (or "you" for current user)
- [ ] Comment submission triggers React Query refetch of task data
- [ ] Empty comment is rejected by validation

## Test Decisions
- Vitest: `POST /api/tasks/[id]/comments` creates comment and returns comment JSON
- Vitest: comment form with empty text is rejected
- Playwright: add comment, verify it appears at top of comment list

## Out of Scope
- Comment editing or deletion (separate ticket)
- Reply/threaded comments (flat comments only for MVP)

## Definition of Done
- `npm run build` compiles cleanly
- Vitest tests pass
- Code review approved
- Feature verified at `localhost:3000`
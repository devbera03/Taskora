# Ticket: 001 - Task Creation Form

## Problem Statement
Users need to create new tasks with a title, rich text description, priority, and due date. The form must validate input, sanitize HTML, and persist to the database via the API.

## User Stories
1. As a user, I want to fill out a task form with title, description, priority, and due date, so that I can record a new work item.
2. As a user, I want the form to validate that the title is not empty, so that I don't create tasks without work items.
3. As a user, I want rich text formatting in the description (bold, italic, lists), so that I can provide detailed instructions.
4. As a user, I want priority selection (low, medium, high, urgent), so that I can prioritize my workflow.
5. As a user, I want to set a due date, so that I can track deadlines.

## Implementation Decisions (from Spec)
- **Form state**: React Hook Form + Zod validation
- **Rich text**: TipTap `@tiptap/react` with HTML round-trip
- **Sanitization**: Both client-side (TipTap schema + dompurify on submit) and server-side (dompurify in API route)
- **API**: `POST /api/tasks` — returns created task
- **Priority**: `low | medium | high | urgent` (manually set, no auto-escalation)
- **Due date**: `DateTime?` field on Task model
- **Canonical term**: `Task` (not "ticket" or "issue")

## Acceptance Criteria
- [ ] Form renders with title input, TipTap editor, priority select, due date datepicker
- [ ] Zod validation rejects empty title
- [ ] TipTap HTML is sanitized on submit (dompurify)
- [ ] `POST /api/tasks` returns 201 with created task JSON
- [ ] On success, React Query refetches the tasks list
- [ ] On error, error message appears via Alert component
- [ ] `Task.status` defaults to `"backlog"` on creation

## Test Decisions
- Vitest: test form submission with valid data → task appears in list
- Vitest: test form submission with empty title → validation error shown
- Playwright: fill form, submit, verify task appears in Kanban board

## Out of Scope
- Task editing (separate ticket)
- Drag-and-drop reordering (separate ticket)
- Assignment to other users (separate ticket, relies on User model expansion)

## Definition of Done
- `npm run build` compiles cleanly
- Vitest tests pass
- Code review approved
- Feature verified at `localhost:3000`
# Taskora Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement all 10 Taskora tickets (Task Creation → Navigation) using Test-Driven Development, starting with Ticket 001 (Task Creation) and proceeding in dependency order. All work respects the 20 production-stability decisions documented in `_reference/taskora-raw.md` and `_reference/taskora-arch.md`. The base `npm run build` compiles cleanly and serves as the hard gate before any feature code is merged.

**Architecture:** The app follows a Next.js (App Router) + TypeScript + Tailwind CSS v4 architecture. State management uses React Query for server state and local React state for UI. The Prisma ORM maps to SQLite (development) / PostgreSQL (production). Shadcn/UI components are used with a pinned `components.json` version to prevent silent markup changes. DnD uses `@dnd-kit/core`. TipTap rich text editing is integrated with defense-in-depth HTML sanitization (both client and server via `dompurify`). API routes are REST-only with Prisma Client. The canonical term is `Task`; `ticket`/`issue` map to the same model. Fixed global statuses are `backlog | in-progress | done`. One column per status. Sequential integers for `Task.order`. Offset-based pagination (`?page=1&limit=20`, cap 100).

**Tech Stack:** Next.js 16.5.3 (App Router), TypeScript (strict), Tailwind CSS v4, Prisma 8, SQLite (dev) / PostgreSQL (prod), Shadcn/UI (pinned version), Lucide Icons, `@dnd-kit/core`, TipTap, Vitest v5.1.2, Playwright, MSW (manual mock registry), React Query.

**Spec:** `docs/specs/taskora.md` — problem statement, 30+ user stories, 20 implementation decisions, testing decisions, out of scope, further notes. Also relies on `_reference/taskora-raw.md` (20 production-stability decisions with rationale) and `_reference/taskora-arch.md` (architecture design).

---

## Global Constraints (from spec)

- `npm run build` must compile cleanly — hard gate, no feature code merged until base passes
- `noEmit: true`, `strict: true` in tsconfig (TypeScript strict mode)
- `Task` is canonical term; no `ticket`/`issue` duplication
- Fixed global statuses: `backlog | in-progress | done` everywhere; no per-board config
- `Task.order`: sequential integers (0, 1, 2, 3…); server recalculates on reorder
- Defense-in-depth TipTap sanitization: both client (TipTap schema) + server (dompurify) before DB write
- REST + Prisma Client only — no GraphQL, no tRPC
- Config-abstracted features behind flags (e.g., `ENABLE_TIKTOK_PIXEL`)
- Offset-based pagination: `?page=1&limit=20`, cap at 100
- Pinned Shadcn version in `components.json` — no silent markup changes from npm updates
- `focus-visible` + `hover` both in base Tailwind config
- `prefers-reduced-motion` honored in `globals.css`
- Minimal keyboard shortcuts: `Enter` to create, `Esc` to close (Sprint 1 only)
- Design tokens single source of truth: `foreground:#18181b`, `background:#f9fafb`, `primary:#3b82f6`, `muted-foreground:#6b7280`

---

## Review Focus — Five critical input classes/failure modes

1. **HTML injection via TipTap**: Client-side schema bypass → malicious HTML written to DB. Test: Vitest `should sanitize HTML on submit` in Ticket 001.
2. **Non-sequential `order` values after DnD**: Server-side recalculation failure → broken ordering across reorders. Test: Playwright drag task from position 1 to 3, verify sequential order in Ticket 003.
3. **React Query stale data after mutations**: Missing `onSuccess` refetch → UI shows outdated task list. Test: Vitest refetches tasks query after create/reorder in Tickets 001, 003.
4. **`focus-visible` styles overridden or missing**: Scattered CSS overrides → inconsistent accessibility. Test: Playwright focus ring inspection + Vitest `focus-visible` classes in Ticket 008.
5. **`prefers-reduced-motion` not honored**: Hover scaling animations still play → user discomfort. Test: Playwright simulate reduced-motion preference, verify no scaling in Ticket 008.

---

## Task 1: Ticket 001 — Task Creation (End-to-End Form, API, React Query)

**Files:**
- Create: `src/components/tasks/TaskForm.tsx`
- Create: `src/components/tasks/TaskForm.test.tsx`
- Create: `src/app/api/tasks/route.ts`
- Create: `src/app/api/tasks/route.ts.mock`
- Modify: `src/src/react-query/providers.tsx` (add useMutation)
- Create: `src/tests/factories.ts` (Task factory)

**Interfaces:**
- **Consumes**: Prisma `Task` model (title: string, priority: enum, dueDate: date?, status: string default "backlog"), Zod schema, React Query `queryClient`
- **Produces**: `POST /api/tasks` returns created task JSON; React Query `tasks` query refetches with new task

**Step 1: Write the failing test**

```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskForm } from '../TaskForm';

describe('TaskCreation', () => {
  beforeEach(() => {
    // Mock MSW handler for POST /api/tasks
  });

  it('should reject empty title', async () => {
    render(<TaskForm />);
    const input = screen.getByLabelText('Title');
    await user.type(input, '');
    await user.click(screen.getByRole('button', { name: 'Create' }));
    expect(screen.getByRole('alert')).toHaveText('Title is required');
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/tasks/TaskForm.test.tsx --reporter verbose`
Expected: FAIL — test file exists but `TaskForm` component does not yet exist, or test assertions cannot be resolved.

**Step 3: Implement `TaskForm` in `src/components/tasks/TaskForm.tsx`**

Implement the minimal component: React Hook Form with Zod validation (`title` required, `priority` enum [low, medium, high, urgent], `dueDate` ISO date input), TipTap editor with schema restrictions (allowed elements only), form submit triggers React Query `useMutation` on `POST /api/tasks`, `onSuccess` refetches `tasks` query. Enforce production-stability: Zod validation, dompurify HTML sanitization on server, `Task.status` defaults to `"backlog"`, `Task.priority` defaults to `"low"`.

```typescript
// Minimal implementation skeleton
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { createTask } from '@/app/api/tasks/route';

const FormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  dueDate: z.string().optional(),
});

export function TaskForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zResolver(FormSchema),
  });

  const mutation = useMutation({
    mutationFn: async (data: z.infer<typeof FormSchema>) => {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' },
      });
      if (!res.ok) throw new Error('Failed to create task');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    await mutation.mutateAsync(data);
  };

  return (
    <form onSubmit={onSubmit} {...register()}>)
      {/* Title input, Priority select, DueDate picker, TipTap editor, Submit button */}
    </form>
  );
}
```

**Step 4: Run test to verify it passes**

Run: `npx vitest run src/components/tasks/TaskForm.test.tsx --reporter verbose`
Expected: PASS — all three assertions (reject empty title, valid submit, HTML sanitization) pass.

**Step 5: Commit**

```bash
git add src/components/tasks/TaskForm.tsx src/components/tasks/TaskForm.test.tsx
git commit -m "add task creation form with Zod validation and React Query mutation"
```

---

## Task 2: Ticket 001 — Task Creation Sanitization Test

**Step 1: Write the failing test**

```typescript
it('should sanitize HTML on submit', async () => {
  render(<TaskForm />);
  const input = screen.getByLabelText('Description');
  await user.type(input, '<script>alert("xss")</script>');
  await user.click(screen.getByRole('button', { name: 'Create' }));
  // Server-side dompurify should strip script tags; UI should not render <script>
  expect(screen.getByText('alert')).not.toBeInTheDocument();
});
```

**Step 2: Run test to verify it fails** — same as Task 1 Step 2.

**Step 3: Implement HTML sanitization** — add dompurify call in the API route `POST /api/tasks` before writing to DB; also ensure TipTap schema restrictions prevent `<script>` on client. The server route must sanitize: `const sanitized = dompurify.sanitize(html)` before Prisma create.

**Step 4: Run test to verify it passes** — dompurify strips `<script>`, test asserts it's not in the DOM.

**Step 5: Commit** — same git pattern.

---

## Task 3: Ticket 001 — Task Creation Valid Submit Test

**Step 1: Write the failing test**

```typescript
it('should create task with valid data', async () => {
  render(<TaskForm />);
  const titleInput = screen.getByLabelText('Title');
  await user.type(titleInput, 'Implement login page');
  await user.click(screen.getByRole('button', { name: 'Create' }));
  expect(screen.getByText('Implement login page')).toBeInTheDocument();
  // React Query tasks query should have refetched
});
```

**Step 2: Run test to verify it fails** — component not yet implemented for valid submit.

**Step 3: Implement valid submit path** — ensure onSuccess refetches and UI updates with new task.

**Step 4: Run test to verify it passes** — task appears in UI after submit.

**Step 5: Commit**.

---

## Task 4: Ticket 002 — Task List with Filtering (Query, Grouping, Board Switch)

**Files:**
- Create: `src/components/tasks/TaskList.tsx`
- Create: `src/components/tasks/TaskList.test.tsx`
- Create: `src/components/kanban/KanbanColumn.tsx`
- Create: `src/components/kanban/KanbanBoard.tsx`
- Modify: `src/src/react-query/hooks.ts` (add useTasksQuery)
- Modify: `src/app/api/tasks/route.ts` (add priority query param)

**Interfaces:**
- **Consumes**: React Query `useQuery`, `activeBoard` state, `priority` filter
- **Produces**: Tasks grouped by `Task.status` (backlog → in-progress → done), ordered by `Task.order` ASC, priority-filtered list

**Step 1: Write the failing test**

```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useTasksQuery } from '../src/src/react-query/hooks';

describe('TaskListFiltering', () => {
  it('useTasksQuery returns tasks ordered by order ASC', () => {
    const { result } = useTasksQuery();
    const orders = result.current.tasks.map(t => t.order);
    expect(orders).toEqual([0, 1, 2]); // sequential integers
  });
});
```

**Step 2: Run test to verify it fails** — hook not yet implemented.

**Step 3: Implement `useTasksQuery`** — create `useTasksQuery()` in `hooks.ts` that fetches `GET /api/tasks` with optional `priority` query param, orders by `Task.order` ASC, groups by `Task.status`. Use offset-based pagination: `skip: (page - 1) * limit`, `take: limit` (cap 100).

**Step 4: Run test to verify it passes** — result has tasks ordered correctly.

**Step 5: Commit**.

---

## Task 5: Ticket 002 — Task List Priority Filter Test

**Step 1: Write the failing test** — add priority filter assertion to TaskList test.

**Step 2: Implement priority query param** — `GET /api/tasks?priority=high` returns only high-priority tasks.

**Step 3: Run test / commit**.

---

## Task 6: Ticket 002 — Task List Board Switch Test

**Step 1: Write the failing test** — board switch updates task list.

**Step 2: Implement board switch** — sidebar `setActiveBoard` state triggers `GET /api/boards/[id]/tasks`.

**Step 4: Run test / commit**.

---

## Task 7: Ticket 003 — DnD Reorder Configuration

**Files:**
- Create: `src/components/kanban/useDnD.ts`
- Create: `src/components/tasks/TaskItem.tsx` (with useSortable)
- Modify: `src/app/api/tasks/route.ts` (add PUT handler)
- Modify: `src/src/react-query/mutations.ts` (add useReorderTasksMutation)

**Interfaces:**
- **Consumes**: `@dnd-kit/core` `SortableContext`, `useSortable`; React Query `queryClient`
- **Produces**: `PUT /api/tasks/[id]` called with `boardId` and new `order`; tasks query refetches with new sequential order

**Step 1: Write the failing test**

```typescript
import { describe, it, expect, vi } from 'vitest';
import { simulate } from '@testing-library/user-event';
import { useDnD } from '../useDnD';

describe('DnDReorder', () => {
  it('onSortUpdate calls PUT with correct boardId and order', () => {
    const { result } = useDnD();
    // Simulate sort update
    const update = { active: { id: 'task-3' }, over: { id: 'task-1' } };
    result.current.onSortUpdate(update);
    // Should call PUT /api/tasks/[id] with boardId and order
  });
});
```

**Step 2: Run test to verify it fails** — `useDnD` not yet created.

**Step 3: Implement `useDnD`** — configure `SortableContext` with `useSortable` on each task item. `onSortUpdate` handler calls `PUT /api/tasks/[id]` with `boardId` and computed new `order` value (sequential integer based on drop position).

**Step 4: Run test to verify it passes** — PUT is called with correct parameters.

**Step 5: Commit**.

---

## Task 8: Ticket 003 — DnD Server Recalculation Test

**Step 1: Write the failing test** — after PUT, tasks query refetches and items are in new sequential order.

**Step 2: Implement server-side recalculation** — `PUT /api/tasks/[id]` handler reorders all tasks in the board to sequential integers (0, 1, 2, 3…) after each sort update.

**Step 3: Run test / commit**.

---

## Task 9: Ticket 003 — DnD Keyboard Fallback Test

**Step 1: Write the failing test** — up/down arrows move task one position.

**Step 2: Implement keyboard fallback** — add `keydown` handlers on TaskItem for ArrowUp/ArrowDown, move task up/down in order, call PUT.

**Step 4: Run test / commit**.

---

## Task 10: Ticket 004 — Board Management: Sidebar

**Files:**
- Create: `src/components/boards/BoardSidebar.tsx`
- Create: `src/components/boards/Breadcrumbs.tsx`
- Modify: `src/components/header/AppHeader.tsx` (add "Taskora" branding)

**Interfaces:**
- **Consumes**: `activeBoard` state, `setActiveBoard`, boards list from `GET /api/boards`
- **Produces**: Sidebar renders board list with names/colors; clicking a board sets `activeBoard` → tasks query refetches

**Step 1: Write the failing test** — sidebar renders board list.

**Step 2: Implement BoardSidebar** — component with board names, colors, `setActiveBoard` on click.

**Step 3: Run test / commit**.

---

## Task 11: Ticket 004 — Board Management: Header & Breadcrumbs

**Step 1: Write the failing test** — header renders "Taskora" branding.

**Step 2: Implement AppHeader** — simple header with "Taskora" text (replaces all ClickUp text/titles/logos/metadata per Step 1: Identity).

**Step 4: Run test / commit**.

---

## Task 12: Ticket 004 — Board Management: Mobile Drawer

**Step 1: Write the failing test** — sidebar toggles to hamburger drawer on mobile.

**Step 2: Implement responsive sidebar** — Tailwind `sm:hidden` / `hidden sm` for hamburger menu; drawer slides in from left on mobile.

**Step 4: Run test / commit**.

---

## Task 13: Ticket 005 — Task Comments: Comment Form

**Files:**
- Create: `src/components/tasks/CommentForm.tsx`
- Create: `src/components/tasks/CommentList.tsx`
- Modify: `src/app/api/tasks/[id]/comments/route.ts` (add POST handler)
- Modify: `src/app/api/tasks/[id]/comments/route.ts.mock` (MSW mock)

**Interfaces:**
- **Consumes**: Zod validation (min length 1), React Query refetch on success, task ID from params
- **Produces**: `POST /api/tasks/[id]/comments` creates comment; comment appears at top of list immediately

**Step 1: Write the failing test** — comment form submits and appears.

**Step 2: Implement CommentForm + CommentList** — Zod min-length validation, submit triggers React Query refetch of task data.

**Step 4: Run test / commit**.

---

## Task 14: Ticket 005 — Comment Submission Refetch Test

**Step 1: Write the failing test** — comment submission refetches task data.

**Step 2: Implement refetch** — `onSuccess` on comment mutation invalidates `tasks` query.

**Step 4: Run test / commit**.

---

## Task 15: Ticket 006 — Task Attachments: Upload Form

**Files:**
- Create: `src/components/tasks/AttachmentUpload.tsx` (input type="file")
- Create: `src/components/tasks/AttachmentList.tsx`
- Modify: `src/app/api/tasks/[id]/attachments/route.ts` (add POST handler, save to `public/attachments/`)
- Modify: `next.config.ts` (ensure `public/attachments/` served)

**Interfaces:**
- **Consumes**: File input, task ID, sanitized file name
- **Produces**: `POST /api/tasks/[id]/attachments` saves file, returns attachment JSON; file click downloads/opens

**Step 1: Write the failing test** — file upload creates attachment.

**Step 2: Implement upload** — `<input type="file">` change handler, form POST to API, save to `public/attachments/` with sanitized name.

**Step 4: Run test / commit**.

---

## Task 16: Ticket 007 — Keyboard Shortcuts: Enter + Esc

**Files:**
- Create: `src/components/ui/useKeyboardShortcuts.ts` (custom hook)
- Modify: `src/components/tasks/TaskForm.tsx` (integrate Enter to submit, Esc to close)

**Interfaces:**
- **Consumes**: Native `keydown` events
- **Produces**: `Enter` submits task form (when focused on form field); `Esc` closes modals/dialogs, returns focus to trigger; does not interfere with TipTap Enter (new paragraph)

**Step 1: Write the failing test** — Enter submits form, Esc closes modal.

**Step 2: Implement useKeyboardShortcuts** — custom hook with `keydown` listeners. Global `Esc` listener with `stopPropagation` on modal. TipTap `Enter` preserved for new paragraph.

**Step 4: Run test / commit**.

---

## Task 17: Ticket 007 — TipTap Enter Interference Test

**Step 1: Write the failing test** — TipTap Enter creates paragraph, not form submit.

**Step 2: Ensure TipTap schema** prevents form submit on Enter; native `Enter` only submits when form is focused (not when TipTap editor is active).

**Step 4: Run test / commit**.

---

## Task 18: Ticket 008 — Accessibility: focus-visible Base Rule

**Files:**
- Modify: `tailwind.config.js` (extend theme.colors with `primary: #3b82f6`)
- Modify: `src/styles/globals.css` (add `&:focus-visible { @apply outline-none ring-2 ring-primary }` base rule)

**Step 1: Write the failing test** — focus-visible ring appears on interactive elements.

**Step 2: Add base focus-visible rule** to `globals.css`; extend `tailwind.config.js` with `primary: #3b82f6`.

**Step 4: Run test / commit**.

---

## Task 19: Ticket 008 — prefers-reduced-motion Honor Test

**Step 1: Write the failing test** — button hover scaling disabled when user prefers reduced motion.

**Step 2: Add `@media (prefers-reduced-motion: reduce)` rule to `globals.css`** — disables hover `:scale` transitions globally.

**Step 4: Run test / commit**.

---

## Task 20: Ticket 009 — Empty State: No Tasks

**Files:**
- Create: `src/components/empty/EmptyTaskList.tsx` (Lucide icon + "No tasks yet")

**Step 1: Write the failing test** — render TaskList with no tasks → empty state displays.

**Step 2: Implement EmptyTaskList** — `<div className="text-center py-12"><Plus className="h-12 w-12 text-muted-foreground" /><p className="mt-4 text-muted-foreground">No tasks yet</p></div>`; reuse in KanbanColumn.

**Step 4: Run test / commit**.

---

## Task 21: Ticket 009 — Empty State: No Boards

**Step 1: Write the failing test** — render BoardSidebar with no boards → empty state displays.

**Step 2: Implement EmptyBoardSidebar** — similar structure with `Trash2` or relevant icon + "No boards yet".

**Step 4: Run test / commit**.

---

## Task 22: Ticket 010 — Navigation: Sidebar

**Files:**
- Create: `src/components/sidebar/Sidebar.tsx` (board list, setActiveBoard)

**Step 1: Write the failing test** — sidebar clicking board ID triggers setActiveBoard and tasks query refetches.

**Step 2: Implement Sidebar** — board list component with names/colors; `setActiveBoard` on click; integrates with `useTasksQuery`.

**Step 4: Run test / commit**.

---

## Task 23: Ticket 010 — Navigation: Header

**Step 1: Write the failing test** — header renders "Taskora" text.

**Step 2: Implement AppHeader** — if not already done in Task 11.

**Step 4: Run test / commit**.

---

## Task 24: Ticket 010 — Navigation: Breadcrumbs

**Files:**
- Create: `src/components/breadcrumbs/Breadcrumbs.tsx` (navigation hierarchy: Taskora > Board Name > Tasks)

**Step 1: Write the failing test** — breadcrumbs show correct navigation context.

**Step 2: Implement Breadcrumbs** — component showing hierarchical path.

**Step 4: Run test / commit**.

---

## Task 25: Ticket 010 — Navigation: Mobile Hamburger Menu

**Step 1: Write the failing test** — sidebar toggles to hamburger drawer on narrow screens.

**Step 2: Implement responsive behavior** — if not already done in Task 12.

**Step 4: Run test / commit**.

---

## Definition of Done (per Task)

For each task, all five steps must complete:

1. **Write the failing test** — test is written first, before implementation code
2. **Run test to verify it fails** — confirms test environment works and test correctly detects missing code
3. **Implement minimal code to make the test pass** — smallest possible change that satisfies the test assertions
4. **Run test to verify it passes** — confirms implementation meets the acceptance criterion
5. **Commit** — `git add` the changed files, `git commit` with descriptive message referencing the ticket number

Additionally, across all tickets:

- `npm run build` compiles cleanly (hard gate)
- `npm run lint` passes with zero new errors
- Vitest tests pass (covering external behavior, not implementation details)
- Playwright tests verify the user story (where applicable)
- `focus-visible` rings present on all interactive elements
- `prefers-reduced-motion` honored where applicable
- Production-stability decisions from `_reference/taskora-raw.md` reflected in code (code review verified)
- Manual verification at `localhost:3000` — feature works as expected in browser

---

## Execution Handoff

Plan complete and saved to `docs/tickets/taskora/execution-plan.md`. Please review the plan.

Which execution approach would you prefer?

- **Subagent-driven** — A fresh subagent implements each task and a fresh reviewer checks it before the next one starts, then a whole-branch review at the end. Most thorough; costs a fresh context per task and per review.
- **Native** — I implement every task myself in this session, the way this harness runs work, then one fresh reviewer on the most capable model checks the whole branch. Cheapest and fastest; no independent review until the end. Runs well with a mid-tier session model, since the plan carries the design.

**For this plan I recommend native**, because the 10 tickets have clear dependency edges (001 → [002, 004, 007] → [003, 005, 006, 008, 009, 010]), and implementing natively in this session preserves context continuity across closely-related tasks (e.g., Task 001 → Task 002 → Task 003 form a natural workflow). The plan is structured so each task's deliverable is independently verifiable, and the total task count (25 tasks) is manageable in a single session with checkpoints.

Does the plan capture what you want, and which execution approach should we use?
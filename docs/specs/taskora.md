## Problem Statement

Taskora is a "plan, track, and ship your work" application that replaces all ClickUp UI text, titles, logos, and metadata with Taskora. The user needs a self-hosted, compile-clean base project that works immediately with SQLite for local development and can migrate to PostgreSQL for production. The base must compile cleanly (`npm run build`) before any feature work begins, and must avoid production errors, bugs, or crashes through careful architectural decisions. The user is setting up a single-app task tracker (not a microservice architecture) with modern web technologies.

## Solution

Taskora provides a full-stack task tracking application built with Next.js 16.5.3 (App Router, TypeScript strict), Tailwind CSS v4, Prisma ORM with SQLite (migrateable to PostgreSQL), Shadcn/UI components, Lucide Icons, @dnd-kit/core for drag-and-drop, TipTap for rich text editing, Vitest v5.1.2 + Playwright for testing. The application enforces production-stability-first decisions that prevent runtime errors, data corruption, accessibility failures, and maintenance burden. All API is REST + Prisma Client; no GraphQL or tRPC. The app compiles cleanly before any module development begins.

## User Stories

1. As a user, I want to create a new task with a title, so that I can record work items.
2. As a user, I want to see a list of tasks organized by status (backlog, in-progress, done), so that I can track work progress.
3. As a user, I want to drag and drop tasks to reorder them, so that I can prioritize my workflow.
4. As a user, I want to assign a task to another user, so that I can delegate work.
5. As a user, I want to add a description with rich text formatting, so that I can provide detailed task instructions.
6. As a user, I want to add comments to a task, so that I can collaborate with teammates.
7. As a user, I want to upload attachments to a task, so that I can share files related to the work.
8. As a user, I want to filter tasks by priority (low, medium, high, urgent), so that I can focus on important work.
9. As a user, I want to set a due date for tasks, so that I can track deadlines.
10. As a user, I want to view a board with columns for each status (backlog, in-progress, done), so that I can use a Kanban-style workflow.
11. As a user, I want to create and organize boards, so that I can separate work by project or context.
12. As a user, I want to see empty states with Lucide icons when there are no tasks, so that the UI feels complete and intentional.
13. As a user, I want to see loading states while data fetches, so that I understand the app is working.
14. As a user, I want to see error messages when something goes wrong, so that I can understand and recover.
15. As a user, I want keyboard shortcuts (Enter to create, Esc to close modals), so that I can use the app without a mouse.
16. As a user, I want focus-visible outlines on interactive elements, so that I can navigate the app with a keyboard (WCAG compliance).
17. As a user, I want reduced-motion considerations, so that I don't experience motion sickness if I have that preference set.
18. As a user, I want to see primary brand-colored focus rings, so that the app feels cohesive and branded.
19. As a user, I want to search or filter tasks, so that I can find specific work items quickly.
20. As a user, I want to soft-delete/archive tasks, so that I can remove them from active view without permanent data loss.
21. As a user, I want to see tooltips on interactive elements, so that I can discover functionality.
22. As a user, I want to see progress indicators for long operations, so that I understand waiting time.
23. As a user, I want to see breadcrumbs for navigation context, so that I know where I am in the app.
24. As a user, I want to see alerts for important messages (success, error), so that I get immediate feedback.
25. As a user, I want to see a sidebar for board navigation, so that I can switch between projects.
26. As a user, I want to see a header with app branding, so that I know which app I'm using.
27. As a user, I want the app to work on mobile devices, so that I can check tasks on the go.
28. As a user, I want SQLite to work instantly for local development without Docker or separate database server, so that I can start coding immediately.
29. As a user, I want to migrate from SQLite to PostgreSQL for production, so that the app scales for more users.
30. As a user, I want Vitest + Playwright tests to verify the app works, so that I catch bugs before deployment.

## Implementation Decisions

| Decision | Rationale (Production-Stability Focus) |
|---|---|
| **Prisma schema** with `Task`, `User`, `Board`, `Comment`, `Attachment` models only | Minimal model surface area → fewer migration bugs, simpler queries, no over-engineered tables. |
| `Task.status` fixed globally to `backlog | in-progress | done` (same for all boards) | One status flow → one UI conditional branch → fewer "status differs by board" bugs, simpler `where: { status }` queries everywhere. |
| `Task.priority` = `low | medium | high | urgent` (manually set, no auto-escalation) | No business rule logic to code-bug → priority is what the user sets, full stop. Simpler = more reliable. |
| `Task.order` = `Int` sequential integers (0, 1, 2, 3…) with full recalculation on reorder | Simple one-code-path reorder → no fractional rounding bugs, no density-scale edge cases. Server recalculates all items' order values after a sort update. |
| `Task.description` = `String?` storing HTML from TipTap with **both** client + server sanitization (dompurify) | Defense-in-depth: if client-side schema is bypassed (JS disabled, browser extension), server still refuses malicious HTML → prevents production data corruption. |
| `Task.dueDate` = `DateTime?` with separate `completedAt: DateTime?` column | Explicit, queryable → no derived-logic bugs ("was this task actually completed last week?" → just check the column). |
| `Task.assignee` = self-referencing `User?` | Supports assignment without external auth setup initially; can expand to Clerk/Auth0 later. |
| `Board` organizes tasks via `Board.tasks: Task[]` and `Task.board: Board?` | Single board assignment per task → simpler queries, no many-to-many junction table complexity. |
| **Single `PUT /api/tasks/[id]`** with `boardId` field for board moves (atomic, remove-from-A + add-to-B in one call) | One API call → no race conditions between "remove from A" and "add to B" steps → fewer duplicate/missing-task bugs in production. |
| **Offset-based pagination** `?page=1&limit=20` with `limit` capped at 100 | `skip` + `take` is straightforward Prisma; no cursor-staleness bugs, no edge cases with partial-page loads. Cap prevents runaway queries. |
| **REST + Prisma Client only** (no GraphQL, no tRPC) | Most battle-tested combo → fewer framework-specific bug types, smaller dependency surface, less surface area for errors. |
| **TikTok pixel behind `ENABLE_TIKTOK_PIXEL` config flag** | If flag is off, no TikTok code runs → zero runtime errors. If turned on later, code path already validated. |
| **Never parse captured ClickUp HTML** (Taskora controls its own HTML) | Trying to parse external app HTML is a never-ending source of breakage. Taskora generates its own markup. |
| **MSW manual mock registry** for API routes in Vitest | Predictable test doubles → tests don't fail → CI doesn't turn red → production build isn't blocked by test errors. |
| **`focus-visible` + `hover` both in base Tailwind config** | WCAG compliance + consistent UI across mouse/Keyboard users → fewer accessibility bug reports, lawsuit risk eliminated. |
| **Explicit Lucide icons** in empty states (imported from `lucide-react`) | Same pipeline as all other icons → no new SVG failure modes, no custom CSS to break. |
| **Pinned Shadcn template version** in `components.json` | npm updates won't silently change component markup → no "my buttons look different after `npm update`" production incidents. |
| **Honor `prefers-reduced-motion`** in `globals.css` via `@media (prefers-reduced-motion: reduce)` | Eliminates entire class of motion-sickness/accessibility lawsuits; zero user complaints about animation when preference is set. |
| **Minimal keyboard shortcuts in Sprint 1**: `Enter` to create task, `Esc` to close modal | Prevents users hitting random keys causing state corruption; early implementation = fewer support tickets, no "keyboard crashes app" reports. |
| **Theme focus ring to primary `#3b82f6`** via `tailwind.config.js` `theme.extend.colors` | Consistent branding → users recognize the app; single config change, not scattered CSS overrides. |
| **`Task` canonical term; `ticket`/`issue` as synonyms in GLOSSARY** | One term = one model → no duplicate "task vs. ticket" tables, no confusion in API responses, no model inheritance bugs. |
| **Fixed global statuses** (all boards share `backlog | in-progress | done`) | One status flow = one UI conditional branch → fewer "why is my status different here?" bugs, simpler query `where: { status }` everywhere. |
| **Kanban columns = one per status, filtered by `status`** (hardcoded order: backlog → in-progress → done) | Minimal UI conditionals → `tasks where status = "in-progress"` → one code path, no "column order" config bugs, no dynamic JSON parsing. |
| **`completedAt: DateTime?` separate column** on Task model | Explicit, queryable, no derived-logic bugs. |
| **Minimal Prisma schema** (YAGNI — add tables later if needed) | No over-engineered tables = fewer migrations, fewer join bugs, simpler queries → smaller surface area for production errors. |
| **Shadcn only `button` initially**; other components added incrementally via `npx shadcn@latest add` with pinned `components.json` | Start small, add as needed. Pinning version prevents unexpected markup changes from updates. |
| **Form state** via React Hook Form + Zod validation | Familiar pattern, less boilerplate than Redux Toolkit, works beautifully with App Router server components. |
| **Server data** via Prisma Client + React Query (`@tanstack/react-query`) | Type-safe DB access out of the box; built-in caching, refetching, stale-while-revalidate; works with App Router server components. |
| **Client UI state** via React `useState` + `useReducer` per component | Falls back to simple state management for modal open/close, form input, drag-and-drag image. |
| **Drag-and-drop** via `@dnd-kit/core` with `SortableContext` + `useSortable` | Reordering triggers `onSortUpdate` → `PUT /api/tasks/[id]` with `boardId` → one atomic API call. Fallback for non-DnD devices via keyboard reorder buttons. |
| **Rich text (TipTap)** with `@tiptap/react` + `dompurify` sanitization on submit | HTML round-trip: HTML from TipTap → stored in DB → rendered on page. Sanitization on both client and server prevents malicious content. |
| **Alert component** with `destructive` variant (Shadcn) for error/success messages | Consistent theming, accessible alert patterns, single source of truth for UI messages. |
| **Progress component** (Shadcn) for long operations | Visual feedback during waiting, consistent with rest of app styling. |
| **Tooltip component** (Shadcn) for interactive element hints | Discoverability without clutter, accessible aria-describedby pattern. |
| **Breadcrumbs** component for navigation context | Users know where they are in the app hierarchy, reduces confusion. |
| **Sidebar** for board navigation with `setActiveBoard` state | Toggles board context; affects `GET /api/boards/[id]/tasks` query. |
| **Header** with app branding "Taskora" | Replaces all ClickUp text/titles/logos/metadata; single source of truth for app identity. |
| ** globals.css** with Tailwind v4 base + Shadcn theme vars (`foreground:#18181b`, `background:#f9fafb`, `primary:#3b82f6`, `destructive:#b91c1c`) | Design tokens are the single source of truth for colors; no scattered CSS overrides. |
| **TypeScript strict mode** (`noEmit: true`, `strict: true` in `tsconfig.json`) | Catches errors at compile time → zero type-related runtime bugs in production. |
| **`npm run build` must compile cleanly before any feature work** | Enforced guardrail → no half-built features blocking CI/CD, no runtime errors from uncompiled code. |
| **Vitest v5.1.2 + Playwright browsers installed** | Unit tests fast (Vitest); end-to-end tests reliable (Playwright); both run in CI. |
| **Lucide Icons** for all SVG icons | Consistent icon pipeline, tree-shakable, no custom SVG assets to manage. |

## Testing Decisions

- **Vitest unit tests** focus on external behavior (API route handlers, component rendering, form validation) not implementation details. Each API route handler has tests for success, validation error, and not-found cases. Component tests render the component and check that user interactions (button clicks, form inputs, DnD reorder) produce expected state changes.
- **Playwright integration tests** verify critical user flows: create task → appear in list, drag-and-drop reorder → order changes, board switch → tasks filter by new board, form submission with validation errors → error messages display, empty state → Lucide icon displays, reduced-motion preference → no scaling animations on hover/focus.
- **MSW manual mock registry** provides predictable test doubles for API routes. Mock handlers are stored as JSON files alongside the routes they mock (e.g., `src/app/api/tasks/route.ts.mock`).
- **Test organization**: `src/tests/` for unit tests, `src/e2e/` for Playwright tests. Test names describe user behavior, not implementation: `should create task with valid data`, `should reorder tasks via drag-and-drop`, `should show error when API returns 500`.
- **Coverage baseline** is acceptable but not mandated — the goal is confidence that critical paths work, not 100% line coverage.
- **CI pipeline** runs `npm run build`, then `vitest run`, then `playwright test`. Any failure blocks merge.
- **Test data** uses factories/fixtures that reflect the production-stability decisions (sequential order integers, fixed status values, sanitized HTML).

## Out of Scope

- Google Calendar sync, Slack webhooks, or email notifications (would require parallel integration tables added later — YAGNI for MVP).
- External authentication (Clerk, Auth0, etc.) — User model exists but no auth UI or API routes; can be added in a later sprint.
- Custom design system from scratch — Shadcn/UI primitives are used as-is; design tokens are Tailwind v4 defaults + Shadcn theme vars.
- Microservice architecture or separate backend-for-frontend — Taskora is a single Next.js app with Prisma ORM.
- 100% test coverage mandate — baseline coverage is the goal; critical paths are prioritized.
- Drag-and-drop beyond simple list reordering — @dnd-kit/core handles vertical list reordering; kanban-style board reorder is the scope.
- Rich text editing beyond task descriptions — TipTap is used only for the `Task.description` field; full document editor is out of scope.
- Cursor-based pagination — offset-based `skip/take` with `limit` cap is the chosen approach for MVP.
- Custom status transitions per board — fixed global statuses `backlog | in-progress | done` apply to all boards.
- Priority auto-escalation or dependency-driven priority changes — priority is manually set by the user.
- GraphQL or tRPC — REST + Prisma Client only.
- Form features beyond create/edit task (no inline editing, no batch operations for MVP).
- Multi-tenant or organization isolation — single-user or team-of-co-located-developers model.
- WebSocket or real-time updates beyond React Query refetch intervals — polling via refetchInterval is the approach.

## Further Notes

- The app is designed to `npm run build` compile cleanly before any feature branch work begins. This is a hard gate — no new module code is merged until the base build passes.
- All 20 production-stability decisions are documented in `_reference/taskora-raw.md` and `_reference/taskora-arch.md` for future reference and onboarding.
- The Prisma schema can be migrated from SQLite to PostgreSQL by changing `datasource db.provider = "postgresql"` and the `DATABASE_URL` env var; existing `prisma migrate` commands handle the diff.
- Shadcn `components.json` is pinned to a specific template version to prevent silent markup changes from `npm update`.
- The `Task` model is the canonical term; `ticket` and `issue` are listed as synonyms in GLOSSARY.md but map to the same `Task` model and API endpoints.
- Keyboard shortcuts implemented in Sprint 1 (`Enter` to create, `Esc` to close) are the minimum viable set; additional shortcuts (↑/↓ reorder fallback, `Cmd/Ctrl+Enter` submit) can be added in Sprint 2.
- Reduced-motion media query in `globals.css` uses `@media (prefers-reduced-motion: reduce)` to disable all hover scaling and focus ring animations — this is a global opt-out for affected users.
- Error boundaries are not implemented at the React tree level; instead, error handling is done via API route try/catch + user-visible error messages rendered by the `Alert` component. This keeps the error handling strategy simple and surface-area-small.
- The domain model philosophy is "one term, one model, one API endpoint" — this prevents the confusion and bugs that come from having `Task`, `Ticket`, and `Issue` as separate models with overlapping fields.
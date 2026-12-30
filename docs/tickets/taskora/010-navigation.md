# Ticket: 010 - Sidebar and Header Navigation

## Problem Statement
Users need a sidebar for board navigation and a header with app branding. The sidebar toggles the active board, which filters the task list. The header displays the "Taskora" brand, replacing all ClickUp text/titles/logos/metadata.

## User Stories
1. As a user, I want a sidebar with my boards listed, so that I can switch between projects.
2. As a user, I want a header with "Taskora" branding, so that I know which app I'm using.
3. As a user, I want breadcrumbs showing my navigation context, so that I know where I am in the app.
4. As a user, I want the sidebar to collapse on mobile, so that I can use the app on smaller screens.

## Implementation Decisions (from Spec)
- **Sidebar**: Component with board list; `setActiveBoard` state toggles active board → affects `GET /api/boards/[id]/tasks`
- **Header**: Simple header with app title "Taskora" — replaces all ClickUp text, titles, logos, metadata
- **Breadcrumbs**: Component showing navigation hierarchy (e.g., "Taskora > Board Name > Tasks")
- **Mobile**: Sidebar becomes a drawer/hamburger menu on narrow screens
- **Design tokens**: Sidebar uses `background:#f9fafb`, `foreground:#18181b` from `globals.css`; header uses `primary:#3b82f6`
- **Canonical term**: `Sidebar`, `Header`, `Breadcrumbs` — Shadcn UI components adapted for Taskora

## Acceptance Criteria
- [ ] Sidebar displays list of all boards with names and colors
- [ ] Clicking a board in sidebar filters the task list to that board's tasks
- [ ] Header displays "Taskora" branding (replaces ClickUp text)
- [ ] Breadcrumbs show navigation context (app > board > tasks)
- [ ] On mobile, sidebar toggles to hamburger menu; drawer slides in from left
- [ ] Sidebar remembers active board across page refreshes (via React Query or localStorage)

## Test Decisions
- Vitest: sidebar clicking board `id` triggers `setActiveBoard` and tasks query refetches
- Vitest: header renders "Taskora" text
- Playwright: verify sidebar board switch changes task list; verify header branding displays; verify mobile hamburger menu opens drawer

## Out of Scope
- Sidebar drag-to-reorder boards (flat list only for MVP)
- Persistent sidebar collapse state across sessions (localStorage could be added later)

## Definition of Done
- `npm run build` compiles cleanly
- Vitest tests pass
- Code review approved
- Feature verified at `localhost:3000` — navigate between boards, verify header and breadcrumbs
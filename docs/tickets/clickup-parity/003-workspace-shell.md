# Ticket 003 — ClickUp-style workspace shell (`/app`)

**Blocked by:** 001, 002
**Blocks:** 004, 005

## Scope
- `src/app/app/page.tsx` + metadata.
- `components/workspace/TopBar.tsx`: workspace pill link, search with Ctrl/Cmd+K, Brain toggle, notifications popover, avatar menu.
- `components/workspace/IconRail.tsx`: dark rail (Home → `/`, Spaces, Chat, Brain, Apps quick views), gradient active state.
- `components/workspace/WorkspaceSidebar.tsx`: workspace nav, spaces tree with counts + delete, create space inline form, mobile drawer.
- `components/workspace/WorkspaceApp.tsx`: state, queries, filters/sort, menus, toast, layout, right panel slot, composer/detail wiring.

## Verification
- `/app` renders with no console errors; search shortcuts focus search; sidebar selects spaces, creates/deletes spaces; Share copies link; mobile drawer opens/closes.

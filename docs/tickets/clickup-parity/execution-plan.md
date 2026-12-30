# Execution Plan — clickup-parity

Order: 001 foundation → 002 data/helpers (tests first) → 003 shell → 004 views/detail → 005 panels → 006 review/run.

## File-level plan

1. **Foundation**
   - `src/app/globals.css` — tokens, fonts vars, brand colors, utility tweaks.
   - `src/app/layout.tsx` — Plus Jakarta Sans + Inter fonts, metadata, body classes.
   - `src/app/icon.svg` — gradient mark favicon.
   - `src/components/brand/Logo.tsx` — `LogoMark`, `Logo`.
   - `src/components/landing/LandingNav.tsx`, `HeroPreview.tsx`, `LandingSections.tsx`, `LandingPage.tsx`.
   - `src/app/page.tsx` — landing page.

2. **Domain layer (TDD)**
   - Tests: `src/lib/task-utils.test.ts`, `src/lib/insights.test.ts`.
   - `src/lib/task-types.ts`; update `src/lib/store.ts`, `src/lib/task-utils.ts`, `src/lib/insights.ts`.
   - API: `src/app/api/tasks/route.ts`, `src/app/api/tasks/[id]/route.ts`, `src/app/api/boards/route.ts`.
   - Hooks: `src/react-query/hooks.ts`.
   - `src/components/tasks/TaskForm.tsx` (+ styles/fields) keeping tests passing.

3. **Workspace shell**
   - `src/components/workspace/WorkspaceApp.tsx`, `TopBar.tsx`, `IconRail.tsx`, `WorkspaceSidebar.tsx`.
   - `src/app/app/page.tsx`.

4. **Views & flows**
   - `ListView.tsx`, `BoardView.tsx`, `OverviewView.tsx`, `TaskComposer.tsx`, `TaskDetailDrawer.tsx`, `ui.tsx` (StatusPill, Avatar, etc.).
   - Delete obsolete: `src/components/tasks/TaskoraApp.tsx`, `TaskList.tsx`, `TaskDetail.tsx`, `EmptyState.tsx`, `TaskList.test.tsx`; `src/components/ui/header.tsx`, `sidebar.tsx`, `breadcrumbs.tsx`, `button.tsx`.
   - Tests: add `src/components/workspace/ListView.test.tsx` covering grouping, open, status cycle, delete/add, and collapse.

5. **Panels**
   - `ChatPanel.tsx`, `BrainPanel.tsx`.

6. **Verify**
   - Run lint/type/test/build; fix issues.
   - Playwright local server on 3100 while iterating; screenshots to temp; compare against clickup.com reference.
   - Rebuild Docker image; reset volume; run `taskora` on 3000; final Playwright against Docker; cleanup scripts.

## Risks
- Next 16 `cacheComponents` restrictions: keep dynamic state in client components; no `force-dynamic` in routes.
- Font download at build time (existing `next/font/google` already works in Docker build; network available).
- Tailwind v4 token names must avoid collisions with default utilities (`text-body` etc. verify generated CSS via build/screenshot).
- dnd-kit hook rules: one `useSortable` per card component.

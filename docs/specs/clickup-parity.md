# ClickUp Visual Parity — Technical Spec

**Module:** clickup-parity
**Reference:** `_reference/clickup-parity-raw.md`, `_reference/clickup-parity-arch.md`
**Date:** 2026-12-30

## Problem

Taskora works functionally but does not resemble ClickUp. The goal is to raise visual and interaction similarity to clickup.com and the ClickUp 3.0 workspace while keeping Taskora branding and every existing feature.

## Solution

- `/` = ClickUp.com-style landing page (Taskora copy/brand) with nav, hero, app preview, logo strip, feature bento, solutions, guides, pricing, dark CTA, footer.
- `/app` = ClickUp 3.0-style workspace with icon rail + sidebar + rounded white main panel, List / Board / Overview views, modal task creation, right-side task detail drawer, Chat and Brain panels.
- Shared palette/typography tokens and pure helper modules.

## Grill session — resolved edge cases

| Question | Resolution |
|---|---|
| Should `/` stay the workspace to avoid breaking bookmarks? | No — ClickUp.com itself is a marketing page. `/` is landing, `/app` is workspace. Landing CTAs (`Get Started. It's FREE`, `Open Taskora`, `Login`, `Sign Up`) all route to `/app`. Old API paths unchanged. |
| What are the user-facing status names? | UI labels map `backlog → Open`, `in-progress → In Progress`, `done → Done`. API values stay `backlog | in-progress | done` so existing data/routes remain valid. |
| Priority labels? | `low → Low`, `medium → Normal`, `high → High`, `urgent → Urgent` in UI. API values unchanged. |
| Which view is default in `/app`? | List (like the ClickUp preview). Board remains one click away and keeps dnd-kit drag-and-drop. Overview is a third tab for stats. |
| How does filtering work with pagination? | Tasks are fetched per active space with `limit=50` and optional `page`. Priority/assignee/search filters and sorting are client-side so List, Board, Overview, and Brain see consistent data. Prev/Next pager appears when `totalPages > 1`. |
| Does Brain need a backend? | No. `buildBrainReply` is a deterministic rule-based helper over workspace tasks (summary, due soon, in progress, focus/priorities, completed, greeting, fallback). |
| What happens when user edits title/description to empty? | Title reverts to the previous non-empty value; description clears to empty string (allowed). |
| Legacy stored tasks lack `assignee`? | Normalized on read to `Dev Bera`. New tasks default to `Dev Bera`. |
| Comment/attachment activity counts? | `listTasks` enriches each task with `commentCount`/`attachmentCount`. Comment and upload mutations also invalidate `['tasks']`. |
| Multiple menus open at once? | `WorkspaceApp` keeps one `openMenu` (`filter | sort | notifications | avatar | apps | null`); outside overlay closes it. |
| Clipboard unavailable? | Share catches errors and shows "Couldn't copy link" toast. |
| Mobile layout? | Icon rail hidden (`md:flex`); sidebar is an off-canvas drawer opened via top-bar menu; right panel is a fixed overlay under `xl`; list rows collapse to title + meta; landing nav has a hamburger sheet. |
| Drag-and-drop when a non-manual sort is active? | Board columns use the current visible order; dropping still sends the full ordered ids to `/api/tasks/reorder`, which persists new `order` values. Manual sort returns on refresh of sort mode. |
| Reduced motion? | Global CSS disables transitions/animations under `prefers-reduced-motion`. |
| Empty states? | No tasks in space → EmptyState with Add Task button; filters match nothing → "No tasks match your filters" + Clear filters; group with zero tasks → subtle inline Add Task row; no notifications → "You're all caught up"; no comments/attachments → muted helper text. |
| Branding rules? | No "ClickUp" text, logo, or metadata in UI; no ClickUp assets copied. Reference only informs layout, palette, and interaction patterns. |

## User stories

1. As a visitor, I land on a page that feels like clickup.com and can start the app in one click.
2. As a user, I can switch between List, Board, and Overview views and see ClickUp-style status pills, priority flags, assignees, and due dates.
3. As a user, I can search (Ctrl/Cmd+K), filter by priority/assignee, sort, and clear filters.
4. As a user, I can create a task from any Add Task trigger with status, priority, assignee, due date, and space preselected where relevant.
5. As a user, I can open a task in a right-side drawer, edit title/description/fields, comment, and upload attachments.
6. As a user, I can drag cards across/within status columns in Board view.
7. As a user, I can create and delete spaces (boards) and see task counts.
8. As a user, I can open Chat and Brain panels from the dark icon rail; Chat accepts messages; Brain answers workspace questions.
9. As a user, I get useful notifications for overdue/urgent/upcoming work.
10. As a keyboard/mobile user, everything remains reachable and labelled.

## Acceptance criteria

- `npx eslint src --max-warnings=0`, `npx tsc --noEmit`, `npx vitest run`, `npm run build` all pass.
- Playwright on desktop (1440×900) and mobile (390×844):
  - `/` shows Taskora landing hero, nav, preview, features, pricing, footer; CTAs navigate to `/app`.
  - `/app` shows rail, sidebar spaces, grouped list, view tabs; create/edit/move/delete task; add comment; upload attachment; search/filter/sort; Board DnD; Chat message; Brain answer; no console errors.
- Docker image rebuilt; container named `taskora` runs on port 3000 with persisted `taskora-data` volume.
- `run.bat` unchanged in behavior (builds + serves on 3000; `/` is landing, `/app` is workspace).

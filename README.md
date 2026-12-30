<p align="center">
  <img src="src/app/icon.svg" width="76" height="76" alt="Taskora logo" />
</p>

<h1 align="center">Taskora</h1>

<p align="center">
  <strong>One workspace built to plan &amp; ship.</strong><br />
  A modern, local-first work management app with a polished marketing site, a full task workspace,
  drag-and-drop boards, and a little bit of everyday magic — all in one codebase.
</p>

<p align="center">
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white&style=flat-square" alt="Next.js 16" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white&style=flat-square" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white&style=flat-square" alt="TypeScript strict" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square" alt="Tailwind CSS 4" /></a>
  <a href="https://vitest.dev"><img src="https://img.shields.io/badge/tests-38_passing-6E9F18?logo=vitest&logoColor=white&style=flat-square" alt="38 tests passing" /></a>
  <a href="https://www.docker.com"><img src="https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white&style=flat-square" alt="Docker ready" /></a>
</p>

<p align="center">
  <img src="docs/screenshots/landing-hero.png" alt="Taskora landing page" width="100%" />
</p>

---

## ✨ Why Taskora

Taskora is a complete, opinionated take on what a modern work OS should feel like: fast, focused, and
genuinely pleasant to use. It ships with two surfaces that share one design language:

| Surface | Route | What it is |
| --- | --- | --- |
| **Marketing site** | `/` | A conversion-ready landing page with hero product preview, feature bento, workflows, guides, pricing, and a bold closing CTA. |
| **Workspace** | `/app` | A full task-management workspace with List, Board, and Overview views, task details, comments, attachments, chat, and a built-in Brain panel. |

Everything runs locally with zero external services. Data is persisted to a JSON store on disk (with
uploads in a companion folder), so you can spin it up, play with it, and reset the demo seed at any time.

> **Branding note:** Taskora borrows familiar layout and interaction patterns from the best modern
> productivity tools, but every logo, wordmark, label, and asset here is original Taskora branding.

---

## 🚀 Highlights

### Workspace
- **List view** with tasks grouped by status (`Open`, `In Progress`, `Done`), collapsible groups, inline status cycling, and per-group quick add.
- **Board view** with drag-and-drop cards across status columns (keyboard-supported via `@dnd-kit`), optimistic ordering, and persisted sort order.
- **Overview view** with stat cards (total, active, overdue, completed), status and priority breakdowns, team workload, and upcoming deadlines.
- **Task detail drawer** to edit title, description, status, priority, assignee, space, and due date — plus comments and file attachments (upload, list, and download).
- **Task composer modal** with validation, accessible labels, `Esc` / backdrop close, and focus management.
- **Spaces** (boards) you can create and delete, with a color palette and automatic task cleanup on deletion.
- **Search, filters & sorting**: full-text search, priority and assignee filters, and manual / priority / due date / title sorting.
- **Notifications panel** surfacing overdue, due-soon, and urgent tasks; clicking a notification opens the task directly.
- **Chat panel** with seeded team conversation, message send, and auto-scroll.
- **Brain panel** — a deterministic, rule-based workspace helper that answers questions about your tasks, workload, priorities, and due dates.
- **My tasks** shortcut, clipboard share, pagination, toast feedback, and empty / no-match states.
- **Responsive shell**: desktop layout with side rail + sidebar + main panel; mobile drawer, stacked toolbar, and overlay panels.

### Landing page
- Sticky navigation with mobile menu.
- Hero with an interactive mock workspace preview.
- Social-proof logo strip, feature bento grid, solutions, guides, pricing tiers, dark call-to-action band, and footer.
- Fully responsive from small phones to wide desktops, with reduced-motion support.

### Under the hood
- **Next.js 16 App Router** with Cache Components enabled (`/` and `/app` prerender as static shells).
- **TypeScript strict** throughout, with pure helper modules for task filtering, sorting, dates, insights, and Brain replies.
- **TanStack Query** for data fetching, mutations, and targeted cache invalidation.
- **Server-side sanitization** on every write, validated enums and assignees, guarded upload sizes, and safe attachment downloads.
- **Accessibility**: modal focus trapping and focus restore, labeled controls, dialog semantics, keyboard-dismissable menus, and reduced-motion styles.
- **Docker** multi-stage production image (no secrets copied into the image) and a one-command Windows launcher.

---

## 📸 Screenshots

| Workspace · List | Workspace · Board |
| --- | --- |
| ![List view](docs/screenshots/workspace-list.png) | ![Board view](docs/screenshots/workspace-board.png) |
| **Workspace · Overview** | **Task details, comments & attachments** |
| ![Overview view](docs/screenshots/workspace-overview.png) | ![Task detail drawer](docs/screenshots/workspace-detail.png) |
| **Chat panel** | **Brain panel** |
| ![Chat panel](docs/screenshots/workspace-chat.png) | ![Brain panel](docs/screenshots/workspace-brain.png) |
| **Mobile workspace** | **Mobile landing** |
| ![Mobile workspace](docs/screenshots/workspace-mobile.png) | ![Mobile landing](docs/screenshots/landing-mobile.png) |

<details>
<summary>Full landing page</summary>
<br />
<img src="docs/screenshots/landing-full.png" alt="Full Taskora landing page" width="100%" />
</details>

---

## 🧱 Tech stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components) |
| UI | [React 19](https://react.dev), [Tailwind CSS 4](https://tailwindcss.com), [Lucide](https://lucide.dev) icons |
| Language | [TypeScript 5](https://www.typescriptlang.org) (strict) |
| Data fetching | [TanStack Query 5](https://tanstack.com/query) |
| Forms | React Hook Form + Zod + server-side sanitization |
| Drag & drop | [@dnd-kit](https://dndkit.com) (core + sortable) |
| Tests | [Vitest](https://vitest.dev) + Testing Library + user-event |
| Runtime | Node.js 22, local JSON data store (`data/taskora.json`) |
| Packaging | Docker multi-stage image + `run.bat` for Windows |

---

## 🏁 Quick start

### Prerequisites
- **Node.js 22+** (Node 20+ generally works; Docker image uses Node 22)
- **npm**
- Optional: **Docker Desktop** for the container workflow

### Run locally

```bash
npm install
npm run dev
```

Open **http://localhost:3000** for the landing page and **http://localhost:3000/app** for the workspace.

On first load, Taskora seeds three spaces (`Product & Engineering`, `Marketing & Creative`, `Operations & Teams`)
with 14 realistic tasks, comments, and an overdue item so every view has something to show.

### Windows one-click launcher

Double-click **`run.bat`**. It installs dependencies if missing, runs a production build, starts the
server on port 3000, and opens your browser automatically.

### Run with Docker

```bash
# Build the production image
docker build -t taskora:latest .

# Run it with a named volume for persisted data + uploads
docker run -d --name taskora -p 3000:3000 -v taskora-data:/app/data taskora:latest
```

Then open **http://localhost:3000**.

Useful container commands:

```bash
docker logs -f taskora                                       # follow logs
docker rm -f taskora && docker volume rm taskora-data        # stop + reset demo data
docker run --rm -v taskora-data:/data alpine rm -rf /data/taskora.json  # reset only the seed
```

> The image is built from `node:22-alpine`, excludes `.env*`, `data/`, and repo-only folders via
> `.dockerignore`, and stores runtime state in the mounted `/app/data` volume.

---

## 🗂️ Data & persistence

Taskora is local-first and needs no database server to run:

- **Store:** `data/taskora.json` (created automatically, seeded on first run).
- **Uploads:** `data/uploads/` (attachment files are stored here and served through an API route).
- **Override location:** set `TASKORA_DATA_DIR=/some/path` to keep data elsewhere.

To reset the demo, delete `data/taskora.json` and `data/uploads/` (or remove the named Docker volume) and
restart — the seed is recreated on the next request.

---

## 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build (port 3000 by default) |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run `tsc --noEmit` in strict mode |
| `npm test` | Run the Vitest suite once |
| `npx vitest` | Run tests in watch mode |

---

## 🔌 API reference

All endpoints live under `/api` and return JSON. Invalid enums, unknown assignees, malformed bodies,
and missing resources receive appropriate `400` / `404` responses.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/boards` | List spaces with task counts |
| `POST` | `/api/boards` | Create a space |
| `DELETE` | `/api/boards/:id` | Delete a space (its tasks become unassigned) |
| `GET` | `/api/tasks` | List tasks — supports `boardId`, `priority`, `status`, `page`, `limit` |
| `POST` | `/api/tasks` | Create a task (validates status, priority, assignee, position) |
| `GET` | `/api/tasks/:id` | Fetch a single task |
| `PATCH` | `/api/tasks/:id` | Partially update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task and its comments/attachments |
| `POST` | `/api/tasks/reorder` | Persist drag-and-drop ordering across statuses/columns |
| `GET` / `POST` | `/api/tasks/:id/comments` | List or add comments |
| `GET` / `POST` | `/api/tasks/:id/attachments` | List or upload attachments (10 MB limit) |
| `GET` | `/api/tasks/:id/attachments/:attachmentId` | Download an attachment safely |

**Statuses:** `backlog` (`Open`), `in-progress` (`In Progress`), `done` (`Done`)
**Priorities:** `low` (`Low`), `medium` (`Normal`), `high` (`High`), `urgent` (`Urgent`)
**Assignees:** `Dev Bera`, `Maya Chen`, `Priya Shah`

---

## 🧭 Project structure

```text
Taskora/
├─ src/
│  ├─ app/
│  │  ├─ page.tsx                 # Marketing landing page (/)
│  │  ├─ app/page.tsx             # Workspace shell (/app)
│  │  ├─ layout.tsx               # Fonts, metadata, providers
│  │  ├─ globals.css              # Tailwind theme tokens + reduced-motion rules
│  │  └─ api/                     # REST route handlers (tasks, boards, comments, attachments)
│  ├─ components/
│  │  ├─ landing/                 # LandingPage, LandingNav, HeroPreview, LandingSections
│  │  ├─ workspace/               # WorkspaceApp, List/Board/Overview views, drawer, panels, toolbar
│  │  ├─ tasks/TaskForm.tsx       # Shared task create/edit form (+ tests)
│  │  └─ brand/Logo.tsx           # Taskora mark / wordmark
│  ├─ lib/
│  │  ├─ store.ts                 # Seeded JSON persistence + domain operations
│  │  ├─ task-types.ts            # Shared types & status/priority/assignee constants
│  │  ├─ task-utils.ts            # Pure filter/sort/format helpers (+ tests)
│  │  ├─ insights.ts              # Deterministic Brain replies & insights (+ tests)
│  │  └─ sanitize.ts              # Server-side text sanitization
│  └─ react-query/hooks.ts        # Queries, mutations, cache invalidation
├─ docs/
│  ├─ specs/                      # Product specs written from the build pipeline
│  ├─ tickets/                    # Vertical-slice tickets + execution plans
│  └─ screenshots/                # Images used in this README
├─ data/                          # Runtime store + uploads (git-ignored, created on demand)
├─ Dockerfile / .dockerignore     # Multi-stage production image
├─ run.bat                        # Windows one-click build + launch
└─ vitest.config.ts               # Vitest + jsdom setup
```

---

## ✅ Quality & verification

The project was verified end-to-end before publishing:

- **Unit tests:** 38 passing across 4 suites — `task-utils`, `insights`, `TaskForm`, and `ListView`.
- **Static checks:** `eslint src --max-warnings=0` and `tsc --noEmit` pass cleanly.
- **Production build:** `npm run build` succeeds with `/` and `/app` prerendered as static shells and
  API routes dynamic.
- **Browser E2E:** A Playwright flow covers the landing CTA, task creation + validation, detail editing,
  comments, file upload, `Ctrl/Cmd+K` search, filters and sorting, My Tasks, board drag-and-drop
  persistence, Overview, Chat, Brain, notifications, space create/delete, task deletion, Share toast,
  and mobile navigation/panels — 15 steps, zero console errors.
- **API checks:** Create/update validation, attachment upload/download headers, 404 handling, and deletes
  were exercised against the running Docker container.

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

---

## ⌨️ Keyboard shortcuts & accessibility

| Shortcut | Action |
| --- | --- |
| `Ctrl/Cmd + K` | Focus and select the workspace search input |
| `Esc` | Close open menus, dialogs, and the task detail drawer |
| `Tab` / `Shift + Tab` | Cycle focus inside open dialogs (focus is trapped and restored on close) |
| `Enter` in title field | Save the edited task title |

- Dialogs (`Create task`, task details, mobile sidebar) expose `role="dialog"`, `aria-modal`, labels,
  initial focus, focus trap, and focus restore.
- Status changes, drag handles, delete actions, and icon-only buttons carry descriptive accessible names.
- Reduced-motion preferences disable animations while preserving visible keyboard focus.
- Respects `prefers-reduced-motion` and responsive breakpoints without horizontal scrolling.

---

## 🧠 Design decisions & limitations

- **Local-first by design:** The JSON store is ideal for a single-user demo and offline development.
  For multi-user production use, the `store.ts` boundary is the natural seam to swap in Prisma + SQLite/PostgreSQL.
- **Deterministic Brain:** `buildBrainReply` is rule-based and works entirely offline — no external services, no keys, no network calls.
- **No authentication layer:** Assignees and "My tasks" are demo identities. Add auth before exposing
  write endpoints beyond your machine.
- **Cache Components:** `/app` is a client workspace wrapped in `<Suspense>` so it prerenders safely
  under Next.js 16 Cache Components without blocking on `new Date()`.
- **Attachments:** Files are served through an explicit download route with `Content-Disposition` and
  `X-Content-Type-Options: nosniff`; uploads are capped at 10 MB.

---

## 🛣️ Roadmap ideas

- [ ] Real authentication and per-user workspaces
- [ ] Prisma + SQLite/PostgreSQL persistence adapter
- [ ] Rich-text task descriptions with TipTap
- [ ] Multiple assignees, tags, and custom statuses
- [ ] Realtime collaboration and presence
- [ ] Import / export (JSON, CSV, Markdown)
- [ ] Expanded E2E suite in CI

---

<p align="center">
  <strong>Taskora</strong> — built to plan, designed to ship. 🚀
</p>

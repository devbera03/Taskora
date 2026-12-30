# Taskora — Project Instructions & 8-Step Pipeline

## 1. Identity & Branding
- App Name: **Taskora** (replace all "ClickUp" UI text, titles, logos, and metadata with **Taskora**).
- Stack: Next.js (App Router), TypeScript (strict), Tailwind CSS, Shadcn/UI, Prisma, SQLite/PostgreSQL, @dnd-kit/core, TipTap.

## 2. Mandatory 8-Step Feature Pipeline
Execute these 8 steps in exact order for every module:
1. **Reverse-Engineer (ea):** Extract _captures/<module>.* into _reference/<module>-raw.md.
2. **Brainstorm (superpowers brainstorming):** Design local architecture in _reference/<module>-arch.md.
3. **Grill With Docs (/grill-me):** Interrogate _reference/<module>-raw.md and _reference/<module>-arch.md until zero edge cases remain.
4. **Technical Spec:** Consolidate findings and grill answers into docs/specs/<module>.md.
5. **Tickets:** Slice docs/specs/<module>.md into vertical-slice tickets in docs/tickets/<module>/.
6. **Execution Plan (superpowers writing-plans):** Generate a file-level implementation plan for the active ticket.
7. **Implement (/tdd):** Build the active ticket test-first following the plan.
8. **Code Review & Run:** Run a strict code review, start http://localhost:3000, and visually verify against _captures/<module>-ui/ via Playwright MCP.

## 3. Security Rules
- NEVER log, copy, or commit cookies/tokens from _captures/*.har into code or docs/.

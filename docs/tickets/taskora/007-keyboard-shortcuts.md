# Ticket: 007 - Keyboard Shortcuts (Sprint 1)

## Problem Statement
Users need keyboard shortcuts to navigate and operate the app efficiently without a mouse. Sprint 1 implements the minimum viable set.

## User Stories
1. As a user, I want to press Enter to create a task, so that I can submit forms quickly without mouse.
2. As a user, I want to press Esc to close modals and dialogs, so that I can dismiss popups quickly.
3. As a user, I want the app to respond to keyboard input consistently, so that I don't get unexpected behavior.

## Implementation Decisions (from Spec)
- **Shortcut 1**: `Enter` key — submits task creation form (when focused on form field)
- **Shortcut 2**: `Esc` key — closes modals, drawers, and dialogs
- **Library**: Native DOM event listeners (`keydown`) — no external dependency added
- **Focus management**: `Esc` focuses the trigger element that opened the modal
- **Canonical term**: `KeyboardShortcut`; documented in GLOSSARY.md as synonyms for `Task`/`Ticket`/`Issue`

## Acceptance Criteria
- [ ] When task creation form is focused, pressing `Enter` submits the form
- [ ] Pressing `Esc` closes any open modal/drawer/drawer and returns focus to trigger
- [ ] Shortcuts do not interfere with TipTap editor (Enter in TipTap creates a new paragraph, not form submit)
- [ ] Global `Esc` listener does not bubble up and cause unexpected page navigation

## Test Decisions
- Vitest: `keydown` Enter event on task form triggers submit
- Vitest: `keydown` Esc event on modal closes modal and restores focus
- Playwright: type Enter in task form, verify task creation; type Esc, verify modal closes

## Out of Scope
- `Cmd/Ctrl + Enter` as alternative submit (can be added in Sprint 2)
- `↑/↓` arrow reorder fallback (covered in Ticket 003: DnD reorder has keyboard fallback)
- Power-user shortcuts (Sprint 2)

## Definition of Done
- `npm run build` compiles cleanly
- Vitest tests pass
- Code review approved
- Feature verified at `localhost:3000`
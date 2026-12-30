# Ticket 005 — Chat & Brain panels

**Blocked by:** 003, 002

## Scope
- `components/workspace/ChatPanel.tsx`: seeded team messages, send message, auto-scroll, close.
- `components/workspace/BrainPanel.tsx`: suggestion chips, ask input, rule-based replies via `buildBrainReply`, auto-scroll, close.
- Wire to IconRail/TopBar; responsive overlay under `xl`.

## Verification
- Chat appends sent message; Brain answers each suggestion sensibly from current tasks; close button hides panel.

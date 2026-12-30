# Ticket 001 — Design foundation, tokens & landing page (`/`)

**Blocked by:** none
**Blocks:** 002, 003

## Scope
- `src/app/globals.css`: ClickUp palette tokens, fonts (`Plus_Jakarta_Sans`, `Inter`), focus ring, reduced motion, helpers.
- `src/app/layout.tsx`: fonts, metadata (`Taskora | One Workspace built to think and work`), favicon `src/app/icon.svg`.
- `src/components/brand/Logo.tsx`: gradient double-chevron mark + Taskora wordmark.
- `src/components/landing/*`: `LandingPage`, `LandingNav`, `HeroPreview`, sections (LogoCloud, Features, Solutions, Learn, Pricing, CtaBand, Footer).
- `src/app/page.tsx`: render landing with metadata.

## Verification
- Landing renders at `/` on desktop + mobile, CTAs link to `/app`, no "ClickUp" text.
- Mobile nav toggle works; preview List/Board mini toggle works.

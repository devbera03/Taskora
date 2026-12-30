# Ticket 006 — Review, Docker rebuild & visual verification

**Blocked by:** 001–005

## Scope
- `npx eslint src --max-warnings=0`, `npx tsc --noEmit`, `npx vitest run`, `npm run build`.
- Rebuild `taskora:latest`, reset `taskora-data` volume once for enriched seed, run container `taskora` on port 3000.
- Playwright scripts for desktop + mobile: landing & workspace screenshots, full flow checks, console error audit.
- Update README/run notes if present; confirm `run.bat` still valid.

## Verification
- All commands pass; container status Up with port mapping `0.0.0.0:3000->3000`; screenshots reviewed.

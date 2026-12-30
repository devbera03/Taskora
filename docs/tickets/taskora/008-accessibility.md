# Ticket: 008 - Accessibility: focus-visible and reduced-motion

## Problem Statement
The app must satisfy WCAG compliance for keyboard users and respect user preferences for reduced motion. Two specific concerns: explicit `focus-visible` outlines and `prefers-reduced-motion` media query handling.

## User Stories
1. As a keyboard user, I want visible focus outlines on all interactive elements, so that I know which element is focused.
2. As a user with motion sensitivity, I want the app to disable hover scaling and focus animations when I enable reduced motion in my OS, so that I don't experience discomfort.
3. As a user, I want the app to be accessible out-of-the-box, so that I can use it without barriers.

## Implementation Decisions (from Spec)
- **`focus-visible`**: Base Tailwind config rule `&:focus-visible { @apply outline-none ring-2 ring-primary }` — consistent focus rings across all interactive elements
- **`prefers-reduced-motion`**: `@media (prefers-reduced-motion: reduce) { *:focus-in { ... } }` in `globals.css` — disables hover scaling, focus ring animations globally
- **Contrast**: Design tokens (`foreground:#18181b`, `muted-foreground:#6b7280`, `background:#f9fafb`) meet WCAG AA contrast ratios
- **`Alert` component**: Shadcn `Alert` with `destructive` variant for error messages — accessible alert pattern with `role="alert"`
- **`Tooltip` component**: `aria-describedby` pattern for accessibility
- **Canonical term**: `Accessibility`; decisions documented in GLOSSARY.md

## Acceptance Criteria
- [ ] All interactive elements (buttons, inputs, links, custom DnD elements) have visible `focus-visible` rings
- [ ] Focus ring color is `#3b82f6` (primary) via `tailwind.config.js` — consistent branding
- [ ] When user's OS has `prefers-reduced-motion: reduce`, hover scaling animations are disabled
- [ ] When user's OS has `prefers-reduced-motion: reduce`, focus ring animation transitions are disabled (but the ring itself remains visible)
- [ ] `Alert` component with `destructive` variant renders with accessible markup

## Test Decisions
- Vitest: `focus-visible` event fires and ring element receives `ring-2 ring-primary` classes
- Vitest: `prefers-reduced-motion` media query disables hover `:scale` transitions
- Playwright: toggle OS reduced-motion preference (or simulate via meta viewport), verify no scaling animation on button hover
- Playwright: verify focus ring appears on interactive element focus

## Out of Scope
- Full WCAG audit (baseline AA compliance through design tokens and component patterns)
- Skip-link navigation (out of MVP scope)
- Screen reader text labels on all icons (Lucide icons are supplemental; core actions have text labels)

## Definition of Done
- `npm run build` compiles cleanly
- Vitest tests pass
- Code review approved
- Feature verified at `localhost:3000` — inspect focus rings, toggle reduced-motion
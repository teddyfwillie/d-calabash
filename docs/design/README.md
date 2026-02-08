# Calabash Design System

A production-ready design system tailored for this repository's stack:

- Next.js 16 App Router
- React 19
- Tailwind CSS v4 (`@import "tailwindcss"` + `@theme`)
- `next/font` for typography delivery

This system is derived from:

- Existing project architecture in `app/`
- Reference visual direction in `docs/design/references/`

## Design Direction

The reference direction is warm, food-centric, and friendly:

- Soft off-white canvas instead of pure white
- Amber/golden accent for high-intent actions
- Charcoal text with high readability
- Rounded cards/chips/buttons with light shadow depth
- Product-forward layouts with clear pricing and action affordances

## Files

- `docs/design/style-guide.md`: Visual and interaction rules
- `docs/design/design-tokens.css`: CSS custom properties + Tailwind v4 token bridge
- `docs/design/design-tokens.json`: Cross-platform token source of truth
- `docs/design/component-specs.md`: Component standards for implementation

## Usage Workflow

1. Import and apply token variables from `docs/design/design-tokens.css` into `app/globals.css` (or split by layer).
2. Build shared UI primitives with the token values first, then compose page sections.
3. Follow `docs/design/component-specs.md` for component anatomy, states, and responsive behavior.
4. Enforce consistency with lint/review checks: no hard-coded one-off color values in components.

## Implementation Notes For This Repo

- Replace the default Geist-only visual language with paired expressive + readable fonts defined in the token files.
- Keep App Router layout structure and expose theme class/variables at `app/layout.tsx` root.
- Prefer semantic tokens (`--color-surface-card`, `--color-text-muted`) over raw tokens in component CSS.
- Use Tailwind utility classes that map to token variables, not arbitrary color literals.

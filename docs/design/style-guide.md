# Style Guide

## 1. Brand Personality

Calabash should feel:

- Warm
- Craft-focused
- Modern but approachable
- Fast and service-oriented

The UI must prioritize food imagery, clear pricing, and low-friction ordering.

## 2. Visual Principles

- Content first: food cards and offer details lead every view.
- Soft structure: rounded geometry and subtle elevation over hard edges.
- Clear hierarchy: large expressive headlines, compact supportive copy.
- Intentful accent: amber is reserved for conversion actions and active states.
- Quiet background: neutral surfaces reduce visual noise around product photos.

## 3. Color System

### Core

- Base canvas: warm near-white (`cream`)
- Primary text: charcoal (`ink`)
- Accent: amber/gold (`saffron`)
- Support accents: herb green, tomato orange for semantic highlights

### Usage Rules

- Primary button uses `saffron` fill with dark text.
- Secondary button uses neutral surface + accent border or text.
- Body text uses `text-default`; never use accent for paragraphs.
- Keep decorative color usage below 15% of viewport area per section.

## 4. Typography

### Font Pairing

- Display: `Baloo 2` (headlines, hero, section titles)
- Body/UI: `Manrope` (paragraphs, metadata, controls)
- Mono (optional engineering/debug surfaces): `JetBrains Mono`

### Scale (Desktop)

- Display XL: 64/68, weight 700
- Display L: 52/58, weight 700
- H1: 44/52, weight 700
- H2: 34/40, weight 700
- H3: 28/34, weight 650
- H4: 22/30, weight 650
- Body L: 18/30, weight 500
- Body: 16/26, weight 500
- Body S: 14/22, weight 500
- Caption: 12/18, weight 600

### Scale (Mobile)

- H1: 34/40
- H2: 28/34
- H3: 22/30
- Body: 16/24
- Caption: 12/18

### Rules

- Headline tracking: -0.01em to -0.02em
- Body tracking: 0 to 0.01em
- Limit body line width to 68ch max

## 5. Spacing and Layout

### Spacing Scale (px)

- 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120

### Containers

- Max width: 1200px
- Outer page gutter: 24px desktop, 16px tablet/mobile
- Section rhythm: 80px desktop, 56px tablet, 40px mobile

### Grid

- Desktop: 12-column, 24px gutters
- Tablet: 8-column, 20px gutters
- Mobile: 4-column, 16px gutters

## 6. Shape and Elevation

### Radius

- Chip: 9999px
- Button: 9999px
- Card: 20px
- Panel: 28px
- Media mask: 24px or circular for hero dish

### Elevation

- Level 0: no shadow
- Level 1: soft card shadow
- Level 2: raised interactive shadow
- Level 3: floating spotlight/action shadow

Shadows should remain low contrast and warm-tinted.

## 7. Motion

### Timing

- Fast: 120ms
- Standard: 180ms
- Expressive: 280ms
- Hero reveal: 420ms

### Easing

- Entrance: `cubic-bezier(0.22, 1, 0.36, 1)`
- Exit: `cubic-bezier(0.4, 0, 1, 1)`
- Interactive: `cubic-bezier(0.2, 0.8, 0.2, 1)`

### Motion Rules

- Use small translate + fade for content reveal.
- Use scale 1.0 -> 1.02 on hover for interactive cards only.
- Respect reduced motion (`prefers-reduced-motion`) by removing transforms.

## 8. Iconography and Imagery

- Icon strokes: 1.75px, rounded caps.
- Icon container chips: neutral surface with subtle border.
- Food imagery: high-saturation photos on quiet neutral backgrounds.
- Chef portraits: circular masks or soft rounded cards.

## 9. Accessibility

- Minimum contrast: 4.5:1 body text, 3:1 large text.
- Visible focus ring on all interactive controls.
- Touch targets: 44x44px minimum.
- Never encode state with color only; pair with icon/label.
- Ensure hover-only info is also accessible on keyboard and touch.

## 10. Content Voice

- Headline tone: upbeat and direct.
- Body tone: concise, practical, service-forward.
- CTA labels: action-first (`Reserve Table`, `Add to Cart`, `Explore Food`).
- Price formatting: `$35.00` with consistent decimal precision.

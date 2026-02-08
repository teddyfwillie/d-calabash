# Component Specs

These specs target Next.js App Router + React components with Tailwind v4 utility composition and tokenized CSS variables.

## 1. Top Navigation

### Purpose

Brand, global navigation, and primary conversion action.

### Anatomy

- Brand mark + name (`Bites`/Calabash equivalent)
- Primary nav links (`About`, `Menu`, `Reviews`, `Blog`, `Contact`)
- Optional icon action (cart/profile)
- Primary CTA (`Reserve Table`)

### Layout

- Height: 72px desktop, 64px mobile
- Container: max 1200px, centered
- Horizontal padding: tokenized gutters

### States

- Default
- Hover (link underline or text darken)
- Active route
- Focus-visible
- Sticky-scrolled (optional background blur)

### Behavior

- On mobile: collapse links into sheet/drawer
- Primary CTA always visible at all breakpoints

## 2. Hero Section

### Purpose

Fast explanation of value + immediate entry points.

### Anatomy

- Display headline
- Supporting copy
- Primary CTA + secondary action
- Featured dish hero image
- Category rail (chips with icon + label)

### Layout

- Desktop: 2-column split (text left, visual right)
- Mobile: stacked with text first and dish image second
- Visual orbit/rings behind dish image as decorative layer

### States

- CTA hover/focus states
- Category chip active state

### Motion

- Stagger reveal: headline -> copy -> CTA -> category chips -> hero image
- Use `--duration-hero` for image reveal and `--duration-standard` for content

## 3. Category Chip

### Purpose

Quick filter or content mode switch.

### Anatomy

- Optional icon/avatar
- Label
- Optional count

### Specs

- Height: 36px default, 40px large
- Padding: 8px 14px
- Radius: full
- Border: soft 1px

### States

- Default: neutral chip bg + muted text
- Hover: slightly darker border and surface
- Active: saffron tint background + strong text
- Focus-visible ring required

## 4. Product Card

### Purpose

Present dish details and fast purchase action.

### Anatomy

- Product image
- Title
- Rating row (stars + count)
- Description (1-2 lines)
- Price
- Secondary/add action button

### Specs

- Width: fluid grid card
- Min height: 290px desktop, 260px mobile
- Radius: `--radius-lg`
- Elevation: `--shadow-1`, hover to `--shadow-2`

### States

- Default
- Hover: translateY(-2px) + raised shadow
- Loading: skeleton
- Out-of-stock: disabled action + label

### Accessibility

- Card action must be keyboard reachable
- Product image `alt` uses real dish names

## 5. Feature Split Section

### Purpose

Communicate trust/service qualities (24/7, chefs, clean kitchen, etc.).

### Anatomy

- Visual portrait or image collage
- Heading + short explanatory paragraph
- Bullet feature grid with icon and label
- Inline action button

### Layout

- Desktop: image left, content right
- Mobile: content below image with reduced bullet columns

## 6. Menu Tabs + Grid

### Purpose

Show broader menu inventory with category switching.

### Anatomy

- Tab/filter row (chips or segmented controls)
- Product grid (reuses Product Card)
- Pagination or next/prev controls (optional)

### Behavior

- Tabs update filtered list without full page reload
- Preserve current tab in URL query (`?category=pasta`) for deep linking
- Keep selected tab style visible and persistent

## 7. Testimonial Card

### Purpose

Social proof and customer sentiment.

### Anatomy

- Quote text
- Avatar
- Name
- Optional rating or role

### Specs

- 3-up desktop, 1-up mobile
- Max quote lines: 5
- Card surface: neutral with subtle border

## 8. Chef Profile Card

### Purpose

Humanize team and elevate service credibility.

### Anatomy

- Portrait
- Name
- Optional title/specialty

### Specs

- Uniform card dimensions in grid
- Image ratio: 4:5 or square
- Rounded top corners + neutral card body

## 9. Promotional App CTA Section

### Purpose

Drive app installs / secondary conversion.

### Anatomy

- Headline + support text
- Primary and secondary CTAs
- Device mockup image
- Decorative food accents

### Layout

- Desktop: split (text and device)
- Mobile: stack with text first

## 10. Footer

### Purpose

Secondary nav, contact, support, legal.

### Anatomy

- Brand summary
- Multi-column link groups
- Contact information
- Copyright

### Specs

- Large top padding for visual closure
- Divider line above footer links
- Maintain high contrast text on neutral surface

## Shared Interaction and Engineering Requirements

### React Component Conventions

- Build each component in `components/` with typed props interfaces.
- Keep style composition through Tailwind classes mapped to tokens.
- Extract repeated primitives (`Button`, `Chip`, `SectionHeading`, `Card`).

### State Model

- Use server components for static sections.
- Use client components for interactive filters/tabs/cart actions.
- URL-driven state for filters where sharable links are useful.

### Responsive Behavior

- Mobile-first class strategy.
- Breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

### Performance

- Use `next/image` for all raster food/portrait assets.
- Add explicit `sizes` on responsive images.
- Avoid layout shifts: reserve image dimensions or aspect ratios.

### Accessibility Checklist (All Components)

- Keyboard focus visible and logical order.
- ARIA labels for icon-only buttons.
- 44x44px minimum target size.
- Semantic landmarks (`header`, `main`, `section`, `footer`).
- Respect reduced motion media query.

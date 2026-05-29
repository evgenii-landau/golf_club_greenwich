# Progress

## Setup

- [x] Stack confirmed: Next.js 15, TypeScript, Tailwind v4, Vercel (2026-05-27)
- [x] Project scaffolded, folder structure created (2026-05-27)
- [x] AmoCRM stub client + API route created (2026-05-27)
- [x] CLAUDE.md project section filled in (2026-05-27)
- [x] npm scripts fixed for Node.js v26 compatibility (2026-05-27)

## Design

- [x] PRODUCT.md created (register, users, personality, anti-refs, principles) (2026-05-27)
- [x] DESIGN.md created (tokens, palette, typography, components, motion) (2026-05-27)
- [x] Shape brief confirmed (EB Garamond + Jost, Restrained palette, Alternating theme) (2026-05-27)

## Sections

- [x] Block 1 — Hero (full-screen photo, headline, inline booking form) (2026-05-27)
- [x] Block 2 — About / Philosophy (text + golf image + stats row) (2026-05-27)
- [x] Block 3 — Interactive Course Map (SVG + hover cards, 4 hotspots) (2026-05-27)
- [x] Block 4 — Membership cards (Silver / Gold / Platinum, inline quote forms) (2026-05-27)
- [x] Block 5 — Events / Venue rental (lead capture form, emerald section) (2026-05-27)
- [x] Block 6 — Gallery + Testimonials (photo mosaic + 3 quotes) (2026-05-27)
- [x] Block 7 — Footer (hours, contacts, callback form) (2026-05-27)

## Layout

- [x] /impeccable layout pass — Platinum card spans full width (2-col identity/benefits), removed 2 redundant kickers (Membership, Gallery), About image uncapped (2026-05-27)

## Redesign — direction "G" (D+A+F remix)

- [x] Design exploration: 6 HTML directions, client picked remix of D (minimalism/grid/fonts) + A (parallax) + F (bold display), vivid emerald (2026-05-29)
- [x] Fonts switched to Anton (display) + Spectral (serif accents) + Archivo (body) (2026-05-29)
- [x] Vivid emerald accent #19a86b applied via design tokens (2026-05-29)
- [x] Hero reworked: parallax fixed bg, Anton headline, tee-times, emerald CTA (booking form + validation preserved) (2026-05-29)
- [x] Section headings → Anton uppercase; stat numbers / quotes / captions → Spectral (2026-05-29)
- [x] DESIGN.md rewritten under direction G (2026-05-29)
- [x] Hero scroll-crossfade: sticky 180vh, image A→B on scroll; fixed overflow-x clip so sticky works (2026-05-29)
- [x] Gallery reworked to option A — hero cell + 3 photos, no caption, 12px gaps (2026-05-29)
- [x] Testimonials reworked to option F — dark, overlapping portraits + quote cards (2026-05-29)
- [ ] Membership cards — restyle to enriched G card (hover-lift, top accent bar, dark featured) — deferred per client
- [ ] Rhythm: Gallery → Testimonials → CourseMap are now 3 dark sections in a row — consider reorder/lightening one
- [ ] Remaining sections to rework under G: Course Map (animated field), Events, Footer

## Infrastructure

- [x] Guest visit inline form (name + phone + date, wired to /api/leads) (2026-05-27)
- [x] Membership quote forms wired to /api/leads (2026-05-27)
- [ ] AmoCRM credentials plugged in + tested
- [ ] Vercel project created + env vars set
- [ ] Deploy to production

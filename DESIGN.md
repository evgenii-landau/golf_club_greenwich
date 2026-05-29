# Design — Direction G

Direction "G" is a remix the client approved after a 6-way exploration:
**minimalism + modular grid + type from D**, **cinematic parallax from A**,
**bold condensed display from F**, with a **vivid, alive emerald** (not the
muted green of earlier drafts).

## Theme

Cinematic dark hero into light editorial body. The hero is a full-bleed
parallax photograph (fixed background) with a bold condensed headline; the
content sections below sit on warm ivory so the page never drops into flat
dead-black after the hero. Rhythm through contrast: dark photographic moments
(hero, deferred quote band, gallery, footer) alternate with light, airy,
grid-disciplined sections (about, membership). Emerald appears as a vivid
accent — accent line, CTA, list markers, indices — never as a flat surface.

Physical scene: a CEO opens this on an iPhone Pro between flights. The hero
feels like standing on the course at golden hour; scrolling into the light
sections feels like stepping into a quiet, well-lit members' room.

## Color Strategy

Restrained. Ivory and near-black carry the surfaces. Emerald is the single
chromatic accent and it is **vivid** — it should read alive on both dark and
light, used in small doses (≤10% of any section).

### Palette

All values in OKLCH. Neutrals tinted toward the brand hue (green, chroma ≤0.01).

```css
@theme inline {
  /* Surfaces */
  --color-ivory:        oklch(97% 0.008 130);   /* near-white, warm-green tint */
  --color-charcoal:     oklch(18% 0.008 170);   /* near-black, cool-green tint */
  --color-coal:         oklch(11% 0.006 170);   /* darkest surface (hero) */
  --color-map-surface:  oklch(14% 0.007 170);   /* course-map surface */

  /* Emerald accent — "Vivid #19a86b" */
  --color-accent:       oklch(66% 0.158 156);   /* accent line, CTA, markers, indices */
  --color-accent-hover: oklch(74% 0.155 156);   /* hover (lifts brighter, not darker) */
  --color-accent-deep:  oklch(50% 0.125 158);   /* on-light text/outline accent */
  --color-accent-tint:  oklch(94% 0.04 155);    /* faint hover tint */

  /* Brass (legacy decorative — being phased out under G) */
  --color-brass:        oklch(72% 0.09 82);

  /* Text */
  --color-cream:        oklch(95% 0.006 130);   /* on dark surfaces */
  --color-graphite:     oklch(42% 0.008 170);   /* secondary on light */
  --color-mist:         oklch(68% 0.008 160);   /* muted on dark */
}
```

Note: hover on emerald goes **brighter** (`--color-accent-hover`), not darker —
the accent should feel like it lights up, in keeping with the "alive" green.

### Section surface map

| Section      | Background            | Text                   |
|--------------|-----------------------|------------------------|
| Hero         | parallax photo / coal | cream                  |
| About        | ivory                 | charcoal               |
| Course Map   | map-surface (dark)    | cream                  |
| Membership   | ivory                 | charcoal               |
| Events       | parallax photo / coal | cream                  |
| Gallery      | coal                  | cream                  |
| Testimonials | ivory                 | charcoal               |
| Footer       | charcoal              | cream                  |

## Typography

Three families, each with a strict role. Loaded via `next/font/google` in
`layout.tsx` as CSS variables.

### Fonts

- **Display — Anton** (`--font-display`, var `--font-anton`). A bold condensed
  grotesque. Used for big statements **in uppercase**: hero H1, section H2s,
  membership tier names (H3), the wordmark. Weight 400 only. Set
  `text-transform: uppercase` and a slightly positive `letter-spacing`
  (≈ `0.01em`). Never italic (Anton has no italic).
- **Serif — Spectral** (`--font-serif`, var `--font-spectral`). A refined
  serif. Used for **numerals and voice**: stat counters, pull-quotes, gallery
  captions, tee-time numbers, card index numerals. Italic cut carries quotes
  and captions.
- **Body — Archivo** (`--font-body`, var `--font-sans`). A geometric sans.
  Everything else: body copy, labels, nav, buttons, form fields, micro-labels.

```css
@theme inline {
  --font-display: var(--font-anton),    Impact, system-ui, sans-serif;
  --font-serif:   var(--font-spectral), Georgia, serif;
  --font-body:    var(--font-sans),     system-ui, sans-serif;
}
```

### Usage rules

- Display (Anton): H1, H2, tier H3, wordmark — **uppercase**, `letter-spacing: 0.01em`,
  `line-height: 1.04–1.06` (give multi-line headings room to breathe).
- Serif (Spectral): stat numbers, quotes, captions, tee times, card indices.
  Italic for quotes/captions.
- Body (Archivo): body max line length 44–65ch; micro-labels at `0.62rem`,
  `letter-spacing: 0.2–0.28em`, uppercase.
- Do not set Anton italic; do not use negative tracking on Anton.

### Scale

Fluid `clamp()` scale (unchanged from prior system; ratio ≈ 1.333).

```css
--text-xs:  clamp(0.75rem, 0.7rem + 0.25vw,  0.875rem);
--text-sm:  clamp(0.875rem,0.85rem + 0.25vw, 1rem);
--text-base:clamp(1rem,    0.95rem + 0.3vw,  1.125rem);
--text-2xl: clamp(1.5rem,  1.25rem + 1.3vw,  2rem);
--text-3xl: clamp(2rem,    1.5rem + 2.5vw,   3rem);
--text-4xl: clamp(2.75rem, 2rem + 3.5vw,     4.5rem);
--text-hero:clamp(3rem,    9vw,              8rem);   /* Anton hero H1 */
```

## Spacing

8-point base scale; section padding fluid.

```css
--section-padding-y: clamp(3.5rem, 7vw, 6.5rem);
--section-padding-x: clamp(1.5rem, 5vw, 4rem);
--container-max:     1320px;
```

## Elevation & Borders

Elevation mostly via surface contrast and hairline borders (`1px` at 8–16%
opacity). One sanctioned shadow: the membership card hover-lift
(`0 18px 40px oklch(21% 0 0 / 0.13)`). Radius is minimal — modernist square
edges; buttons `2px`, cards up to `16px` where a softer block is wanted. No
pill buttons, no gradient fills.

## Motion

```css
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
--ease-out-expo:  cubic-bezier(0.16, 1, 0.3, 1);
--duration-fast:   150ms;
--duration-base:   280ms;
--duration-slow:   500ms;
--duration-appear: 700ms;
```

- **Hero parallax:** background fixed (`background-attachment: fixed`) so the
  photo holds while content scrolls over it.
- **Scroll reveal:** `opacity 0→1`, `translateY(24px→0)`, expo, 700ms.
- **Stat counters (About):** numbers count up on scroll-in; the rating renders
  as gold stars that pop in one by one. Spectral numerals.
- **Card hover:** lift `translateY(-6px)` + shadow + an emerald top-bar wiping
  in left→right.
- All entrances respect `prefers-reduced-motion: reduce`.

## Components

### Button

No gradient, no pill. Square-ish (`2px` radius).

```
Primary (emerald, on dark):
  bg --color-accent, text near-black (oklch(15% 0.04 158))
  font Archivo 600, 0.72rem, letter-spacing 0.16em, uppercase
  hover: bg → --color-accent-hover (brighter)

Inverse (cream, on dark):  cream bg, charcoal text — used for form submit.
Ghost (on dark):           transparent, 1px hairline border, hover → emerald.
Outline (on light cards):  1px ink border, hover → fills ink / text ivory.
```

### Hero

Full-bleed parallax photo (fixed bg) + bottom-anchored content. Order:
micro-eyebrow → emerald accent line (with glow) → Anton uppercase H1 →
row of [sub + CTA] and [tee-times list]. Expandable booking form (name +
phone + date) with full client validation lives inline under the CTA.

### Stat counter (About)

Spectral numerals, Archivo uppercase label beneath. Count-up animation on
scroll; the service-rating stat animates five gold stars in sequence. No cards
— numbers sit on the ivory surface, separated by hairline dividers.

### Membership card

Light card on ivory; the **Gold** (middle) card inverts to dark for emphasis.
Tier name in Anton uppercase, category micro-label in emerald, "Price on
request", inline quote form (name + phone) with validation. Target enriched
state (deferred): hover-lift + emerald top-bar + dark featured card per the
G mockup.

### Course map hover card

Custom SVG, 18 holes + 4 interactive hotspots. Tooltip on a dark surface with
an emerald connector line; appears on hover/focus, keyboard accessible.

### Form fields

`border-bottom: 1px` only. Dark sections use the `.field` class (cream text,
hairline underline, emerald focus); light sections use `.field-light`. Labels
shift to emerald on focus. Error text in `oklch(80% 0.12 30)`.

## Imagery

Placeholder strategy until real assets arrive: `https://images.unsplash.com/`.
- Hero: dark golf-course aerial / fairway at golden hour.
- About: perfect fairway texture, close crop.
- Gallery: candid club atmosphere, warm tones, no plastic smiles.
- Events: dimly lit banquet interior, terrace at dusk.
- Below-the-fold imagery lazy-loaded; reserve space to avoid layout shift.

## Status / open threads

- Client approves Hero + About as-is. Course Map, Membership, Events, Gallery,
  Testimonials, Footer to be reworked **gradually**, section by section.
- Wishlist: scroll-driven image swap in/after the Hero (one photo leaves, a
  second appears); animated field render in "The course"; richer testimonials;
  enriched membership cards.

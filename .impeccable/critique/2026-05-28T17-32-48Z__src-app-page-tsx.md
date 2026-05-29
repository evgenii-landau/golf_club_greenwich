---
target: src/app/page.tsx
total_score: 27
p0_count: 0
p1_count: 2
p2_count: 3
timestamp: 2026-05-28T17-32-48Z
slug: src-app-page-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Nav has no active-section state as user scrolls |
| 2 | Match System / Real World | 4 | Copy and terminology are on-brand and natural throughout |
| 3 | User Control and Freedom | 3 | All forms have cancel; no "back to top", forms retain data on error |
| 4 | Consistency and Standards | 3 | Submit button styling varies across forms (cream / accent / ghost) |
| 5 | Error Prevention | 2 | Phone accepts any string; date field allows past dates; noValidate without client-side fallback |
| 6 | Recognition Rather Than Recall | 3 | Single nav link — Events, Course, Gallery reachable only by scrolling |
| 7 | Flexibility and Efficiency | 2 | No skip-nav link; no keyboard shortcut to reach key sections; nav breadth is one link |
| 8 | Aesthetic and Minimalist Design | 3 | Clean; Silver/Gold cards share identical visual weight |
| 9 | Error Recovery | 2 | "Error. Try again." in MembershipCard; no field-level errors, no recovery path |
| 10 | Help and Documentation | 2 | No process explainer; "Price on request" gives zero range cue |
| **Total** | | **27/40** | **Acceptable** |

## Anti-Patterns Verdict

**LLM assessment**: Does not read as AI-generated. Headline is specific and unexpected. Bottom-anchored hero layout, distinctive copy, brass stat separators all feel deliberate. Soft concern: Silver/Gold membership cards share identical visual treatment — two template-populated containers rather than a designed tier hierarchy.

**Deterministic scan**: CLI detector not bundled. Manual code review used as fallback. No absolute ban violations found. Silver/Gold card identity issue confirmed manually.

## What's Working

1. **Hero bottom-anchoring + copy register.** Headline is decisive, non-centered, non-generic.
2. **Progressive form disclosure.** All four CTAs use grid-template-rows accordion. No modals.
3. **Platinum card inversion.** Dark-on-light / light-on-dark contrast signals tier hierarchy without price tags.

## Priority Issues

**[P1] Phone validation accepts any string — all four forms**
- Why: Every lead form collects phone as primary contact. Miskeyed numbers produce uncallable leads.
- Fix: Client-side `phone.replace(/\D/g, '').length >= 10` check before submit. Inline error on phone field.
- Command: `/impeccable harden`

**[P1] No skip-to-main-content link — WCAG 2.4.1 failure**
- Why: Keyboard/screen reader users must tab through header before reaching content.
- Fix: `<a href="#main-content" class="sr-only focus:not-sr-only">Skip to main content</a>` + `id="main-content"` on `<main>`.
- Command: `/impeccable harden`

**[P2] Silver and Gold membership cards are visually indistinguishable**
- Why: High-stakes conversion section. User must read both cards fully to find any difference.
- Fix: Use brass accent stripe for Gold (instead of emerald), keeping emerald for Silver. Two existing tokens, no new design work.
- Command: `/impeccable bolder`

**[P2] Error recovery too generic — MembershipCard worst case**
- Why: "Error. Try again." gives no recovery path for highest-value leads.
- Fix: "Request failed — please call +7 (499) 123-45-67 or try again." Wire phone from a single constant.
- Command: `/impeccable clarify`

**[P2] Navigation has one link for a seven-section page**
- Why: Referred leads looking for Events or Contact must scroll past three full sections.
- Fix: Add Events (#events) and Contact (#contacts) to header nav. Max three links total.
- Command: `/impeccable layout`

## Persona Red Flags

**Jordan (First-Timer)**:
- "Price on request" provides no anchor — ambiguity reads as luxury OR as missing info.
- Course map hotspot tooltips on mobile: iOS simulates onMouseLeave after tap — tooltips flash and disappear (~50ms). Functional bug, distinct from touch target size.
- No email confirmation or reference after form submit — trust gap for first-time inquiry.

**Casey (Mobile, interrupted)**:
- Hero booking form expands below fold; submit button off-screen on small viewports. No scroll indicator.
- Footer callback is deepest page destination for fastest callback intent — path friction.

**The Club Executive (project-specific)**:
- Back-navigation between Events and Membership sections requires full manual scroll. No anchor shortcut visible from Events.

## Minor Observations

- `--duration-slow: 500ms` defined in DESIGN.md but absent from globals.css `:root`.
- "120+ Exclusive members" stat may undermine credibility or signal too-exclusive — consider replacing with a more credibility-signaling stat.
- Gallery mosaic main photo doesn't span at 767px; breakpoint at 768px is slightly too high.
- `<footer>` inside testimonial `<div>` can be announced as landmark — prefer `<figure>` + `<figcaption>`.
- Hero date input has no `min` attribute — past dates accepted.

## Questions to Consider

- Is the hero CTA ("Book a guest visit") too accessible? Does the self-selection filter work, or do wrong-audience inquiries slip through?
- Would a tier pre-selection step before the membership form produce more actionable leads for the manager?
- The course map is the emotionally lowest section — could a single course photo with a pin overlay replace the SVG schematic entirely?

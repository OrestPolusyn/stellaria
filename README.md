# Stellaria™ — FE Test Deliverables

Launch assets for **Stellaria™** (Deep Space Pharma, STL-PI-2095-03 — fictional):
a 300×600 animated HTML5 banner ad and a 600px responsive HTML email.

```
assets/copy.js               → single source of truth for ALL copy (banner + email + ISI)
build.mjs                    → zero-dependency Node build: copy.js + templates → index.html
banner/
  index.template.html        → edit this (placeholders like {{banner.frame1Headline}})
  index.html                 → BUILT — do not edit by hand
  styles.css, script.js, assets/
email/
  index.template.html        → edit this
  index.html                 → BUILT — do not edit by hand
  assets/
_ref/                        → original design comps (JSX + reference screenshots)
```

## Build & run

```bash
npm run build                 # regenerate banner/index.html + email/index.html
npm run serve                 # static server at http://127.0.0.1:8765

open banner/index.html        # built files also open directly
open email/index.html
```

`build.mjs` resolves `{{path.to.key}}` placeholders against `STELLARIA_COPY`,
generates list blocks (email benefits, references, ISI sections in both builds)
from the copy arrays, HTML-escapes all values and encodes non-ASCII as numeric
entities for email-client safety. An unknown copy key fails the build — typos
can't ship.

**Copy changes → edit `assets/copy.js`. Markup changes → edit the
`*.template.html` files. Then `npm run build`.**

For real email testing, image paths in `email/index.html` (`assets/*.png`) must be
swapped to absolute hosted URLs before sending (standard pre-flight step).

## 01 · Banner (300×600)

- **Stack:** plain HTML + CSS + vanilla JS at runtime. No libraries.
- **Weight:** ~110 KB total (capsule PNG resized to 320px ≈ 2.3× of its 140px max display size). Well under the 1 MB cap.
- **Animation:** top 300×300 region only. F1 (statement) → vertical slot-machine swap → F2 (capsule scale+fade in, CTA settles after the motion lands) → capsule transforms in place (scale + glide right) while copy crossfades → F3 (count-up to 412, staggered sub-headline). Plays once, holds on F3 — no loop. Total runtime ≈ 13 s, inside IAB 15 s expectations. The stat target is build-injected (`data-target`), not hardcoded in JS.
- **Easing:** one decelerating curve (`cubic-bezier(0.16,1,0.3,1)`, from brand tokens) reused across every transition. Only `transform`/`opacity` are animated.
- **Links & clickTag:** every link is a real `<a href>`. The exit is a full-stage overlay anchor (`.banner__link`, covers the animated 300×300 region); the CTA is its own anchor layered above it. Both hrefs are swapped to the ad-platform `clickTag` at runtime. The ISI sits **outside** the exit link, so ISI scrolling/clicks never fire the exit, and the PI reference inside the ISI is a normal underlined link.
- **ISI UX:** fixed 300×300 lower panel, natively scrollable (`overflow-y: auto`) with a thin branded scrollbar — native scroll beats custom JS scroll for reliability, touch support and a11y. A "Scroll ▼" hint gently pulses (CSS keyframes) and hides — `opacity` + `visibility` — after first scroll. Full ISI copy (incl. complete Boxed Warning) is included, not the comp's truncated preview; the warning diamond is a CSS `::before`, not markup.
- **Accessibility:** `prefers-reduced-motion` renders the final composed frame statically (full message + CTA, stat at 412) and disables the hint pulse. ISI region is keyboard-focusable (`tabindex="0"`, `role="region"`, labelled).
- **Ad standards:** `meta name="ad.size"`, global `clickTag` var, overlay exit link.
- **Code conventions:** BEM class naming throughout (`banner__frame--statement`, `isi__heading`, `is-entered` state classes — no numeric class names); semantic markup (`header`, `section`, `footer`, `h1`–`h3`, `p`) with proper heading hierarchy; `meta description` for SEO hygiene.
- **Browsers:** current Chrome, Safari, Firefox, Edge.

## 02 · Email (600px)

- Table-based layout, all CSS inline; `role="presentation"` on every layout table.
- Fixed 600px on desktop via MSO ghost table; fluid below 620px (`max-width`, mobile padding/type adjustments in `@media` — progressive enhancement, ignored by Outlook desktop).
- **Outlook 2016:** ghost tables, VML `roundrect` bulletproof CTA, `PixelsPerInch` fix, MSO table resets, web-safe font stack only (Helvetica/Arial + monospace stack). Starfield background is a CSS enhancement — Outlook gets the flat `#05070C` it can render.
- **Dark mode:** design is dark-native; `color-scheme: dark` meta declared, all backgrounds set via `bgcolor` + inline style so nothing inverts/breaks. Logos/icons are PNGs with brand-correct colors baked in.
- **Images:** wordmark/lockup/icons exported as @2x PNGs (SVG isn't supported by Outlook/Gmail); capsule at 880px (2× of 440px slot). All have alt text; meaningful content remains readable images-off.
- Hidden preheader with whitespace-hack padding so inbox preview doesn't bleed into body copy.
- **Links:** all CTAs/references/unsubscribe are `<a href>`; the footer "Unsubscribe" / "update preferences" links are generated by the build from the copy string itself.
- **Semantics:** within email constraints — `h1` hero, `h2` section/benefit titles, `h3` ISI headings, `p` for all copy (with `margin:0` resets so Outlook spacing stays controlled); BEM class names (`email__container`, `email__section`, `email__hero`); descriptive asset names (`icon-homeostasis.png`, etc.).

## Testing matrix

| Client | How | Result |
|---|---|---|
| Chrome / Firefox / Safari / Edge (banner) | Local + Playwright screenshots per frame, diffed against the comps; hit-testing of the exit link / CTA / ISI verified programmatically | Pass — frame-accurate vs comps |
| Gmail web / iOS / Android | Code-level review against known Gmail constraints (inline CSS, no `<style>` reliance for layout, <102KB HTML) | Expected pass — not live-sent (no ESP/Litmus access in scope) |
| Apple Mail (macOS/iOS) | WebKit render = Safari engine, verified locally | Pass |
| Outlook 365 web | Code-level review (no VML needed there; table layout) | Expected pass |
| Outlook 2016 desktop | Not available on macOS — mitigated via MSO conditionals, VML CTA, ghost tables, no padding-on-div layout, no background images in layout-critical areas | Needs one Litmus/EoA pass before send |

## Known issues / trade-offs / QA notes

- **Copy discrepancies caught in QA** (comp page vs downloadable `copy.js` vs markdown spec):
  - F3 headline: `copy.js` + comps say "Cleared for missions ≥ 2.4 AU." — markdown spec says "≥ 90 days." `copy.js` is now the build source, so the comp/copy.js version ships.
  - Banner product label: comps render "Stellaria™ · morphanidine-C 12 mg"; `copy.js` has `frame1Sub: "Stellaria™ (morphanidine-C) 12 mg tablets"`. Since copy.js is the source of truth, the build uses the copy.js text — change `frame1Sub` in `copy.js` if the comp wording is preferred.
  - CTA: copy deck says "Learn More"; comps render "Learn more". Copy deck wins.
- Banner starfield is pure CSS gradients (zero image weight) — identical to the comp's `.ds-starfield` token.
- Email starfield hero degrades to flat obsidian in Outlook (acceptable: decorative).
- `text-wrap: balance` used for banner headlines (as the comps imply); older browsers ignore it — the local PostCSS lint flags it only because its preset predates the property.
- All links point at the fictional `stellaria-hcp.dsp` domain — will not resolve.

## Time spent

≈ 1.5 hours (analysis, both builds, build tooling, visual QA, README).

## AI / LLM usage

Built with an AI coding agent (Claude in Windsurf/Cascade): used to extract exact pixel
values from the comp source (the comp page ships its JSX, which was treated as the
design source of truth), scaffold both builds and the copy-injection build script, and
run automated visual QA — Playwright screenshots of each banner frame and the email,
diffed side-by-side against the live comps, plus programmatic hit-testing of every
link. All copy flows from the provided `copy.js` through the build (never retyped) to
guarantee zero text errors. Every output was reviewed manually; the copy-discrepancy
findings above came out of that review.

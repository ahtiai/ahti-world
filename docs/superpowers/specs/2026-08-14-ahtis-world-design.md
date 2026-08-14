# Ahti's World

## Purpose

One page. Three products.

## Stack

Static HTML, CSS, and JavaScript. No framework. No runtime dependencies.

## Visual system

- Body: Figtree.
- Wordmark: Kalam 700.
- Paper: `#fffdf4`.
- Ink: `#101912`.
- Blue: `#1600b8`.
- Deep blue: `#09004c`.
- Pink: `#f59bff`.
- Lime: `#bcf53c`.

## Page

1. Header: `HUMAN FIRST. ALWAYS.`
2. Hero: centered `AHTI'S WORLD` wordmark.
3. Products:
   - Ahti → `https://www.ahti.at`
   - Let's f*cking G.O.A.T. → `https://www.lfgo.at`
   - Vibinglit.es → no link; `Soon`

Product rows use local service marks inside circular fields. Vibinglit.es uses a provisional `VL✦` mark.

## Motion

The wordmark stays centered.

Twelve outlined echoes use the approved `mirror-sweep` animation. Every echo shares the same four-point orbit and has its own `--depth`, `--scale`, and opacity. The echoes rotate around the wordmark as one ray volume. The globe rotates independently.

The hero begins immediately and doubles as loading feedback. The same animation remains active on the page. Hover or focus pauses it. Reduced-motion users receive a static wordmark.

## Interaction

Entire linked rows are clickable. External links open in the same tab. Keyboard focus is visible. Vibinglit.es is not interactive.

## Responsive behavior

The hero remains centered. Type, echo width, row spacing, and marks scale down below 520px. No horizontal scrolling.

## Metadata

- Title: `Ahti's World`
- Description: `Human first. Always.`
- Theme color: `#1600b8`

## Delivery

- Repository: `ahtiai/ahti-world`
- Branch: `main`
- Vercel team: `Ahti`
- Vercel project: `ahti-world`
- Production domain: `ahti.world`

## Verification

- Valid outbound links.
- Responsive desktop and mobile screenshots.
- Keyboard focus and reduced-motion checks.
- No console errors.
- Production response at `https://ahti.world` after deployment and DNS binding.

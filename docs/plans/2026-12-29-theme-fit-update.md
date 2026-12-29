# Plan — Crown Events: theme-fit update (A: black+gold, grade off-key photos, add icon set)

## Context
Verified in `docs/research/2026-12-29-theme-fit-verification.md`. The black-&-gold
system already works (WCAG AAA; hero scrim handles the bright mandap). Two photos are
off-key (Destination green/white, Intimate white/purple) and the site has no icon
system. This plan keeps pure black, grades those photos into the gold key, and adds a
coherent thin-line gold icon set. Static export (GitHub Pages, base `/crown-events-ettumanoor`).

## Global Constraints
- Base stays **pure black `#0a0a0a`** (Option A). No base-color shift, no espresso/blush.
- Gold `#d4af37`, gold-soft `#e8c87a`. Ivory `#f5f1e8`.
- **All image `src` must use the `Img` / `withBase` helper from `components/Photo.jsx`**
  (base path `/crown-events-ettumanoor`). Never a raw `/img/...` string.
- **Icons: inline SVG only. No CDN, no new runtime dependency** (static export stays dep-free).
  One 24×24 viewBox, `stroke="currentColor"`, `strokeWidth="1.5"`, `fill="none"`,
  `stroke-linecap="round"`, `stroke-linejoin="round"`. Icons inherit color (gold/ivory)
  via CSS `color` / `currentColor`.
- Keep `page.js` section structure & data arrays intact; only add icon keys and grad
  classes where specified. Do not restructure other sections.
- Commit on branch `theme-fit-update` (NOT main).

## Task 1: Icon system
Create `components/Icon.jsx` and wire it into `app/page.js` + `app/globals.css`.

`components/Icon.jsx`:
- Export an `Icon` component: `<Icon name="envelope" size={24} />` (also accept a
  `className`/`color`-via-`style`). Renders one `<svg>` from a path map. Default
  24×24, stroke currentColor 1.5, fill none, rounded caps/joins.
- Provide a consistent line-icon set (hand-authored, same stroke weight). Include at
  least these keys: `envelope, compass, gem, percent, flag, arch, route, cup, speaker,
  bulb, sparkle, camera, star, clock, users, chat, instagram, arrow`. Each a simple,
  recognizable 24px line glyph.

Wire into `app/page.js` (import Icon):
- **Services**: add an `icon` key to each of the 8 `SERVICES` entries
  (invitations→envelope, planning→compass, design→gem, logistics→route,
  catering→cup, sound→speaker, experiences→sparkle, photography→camera).
  Render a gold `<Icon>` to the left of each service `h3` in the `.svc` row.
- **Process**: replace the text `→` arrow between steps with a gold `<Icon name="arrow">`.
- **Stats**: add one small gold `<Icon>` per stat (sparkle, star, clock, users) by the number.
- **Testimonials**: replace the `★★★★★` text with five gold SVG star `<Icon>`s.
- **Footer**: add a small gold chevron/`arrow` icon before each quick-link.

`app/globals.css`: add `.svc` icon sizing/color (gold, ~22px, aligns with the title),
`.stars svg` (gold fill, ~14px, gap), process arrow color (gold), footer link icon color.
Ensure icons read as one coherent family (same weight/size).

Acceptance: all 8 services + 5 process arrows + 4 stats + 5 stars + footer links show a
gold inline icon; no external icon lib; site still builds.

## Task 2: Photo grade + contrast + hero seam
`app/globals.css`:
- Add a **warm-gold grade** modifier `.photo--grade` that overlays a subtle gold tint and
  gently warms/saturates the image so off-key photos fit the gold key
  (e.g. a `::before` gold gradient in soft-light blend over the img, and/or a filter
  adding slight `sepia`/`saturate`/warmness). Must look subtle, not a posterization.
- **Hero top-edge feather**: fade the hero image's top into the black canvas to remove the
  top-corner "dark rectangle" seam (top gradient overlay or a mask/gradient on the hero img).
- **Contrast fix**: lighten `--muted-2` (currently `#6f685c`, 3.59:1 on black) to a value
  ≥ 4.5:1 on `#0a0a0a` (e.g. ~`#8f887a`). Verify with a contrast check.

`app/page.js`:
- Set the `grad` class to include `photo--grade` for the two off-key categories
  (**Intimate** and **Destination**) and for **team2** (bright white banquet) in the
  gallery. Leave the on-theme warm-gold photos (cultural, traditional, stage, team1,
  team4) unchanged.

Acceptance: Destination + Intimate read as warm-gold (no green/white/purple clash) on the
dark canvas; team2 no longer "jumps"; hero top edge feathered into black; meta text
contrast ≥ 4.5:1; on-theme photos look unchanged.

## Task 3: Build + local verify
- Build static export with base path:
  `cd /home/dietpi/crown-events-ettumanoor && BASE_PATH=/crown-events-ettumanoor NEXT_PUBLIC_BASE=/crown-events-ettumanoor NEXT_EXPORT=1 npm run build`
- Confirm `out/` contains the new inline icon SVG markup and that no external icon
  asset/CDN is referenced.
- Confirm the local preview (port 3459 serving `out/`) reflects the change.

## After the plan (controller, not a task)
Whole-branch review → merge to `main` (prod deploy) → verify prod URL + browser screenshots.

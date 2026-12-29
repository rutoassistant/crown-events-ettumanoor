# Theme-Fit Verification — Crown Events Portfolio

**Date:** 2026-12-29
**Live site:** https://rutoassistant.github.io/crown-events-ettumanoor/
**Question:** Which theme direction (A / B / C) is the best fit for the *current* photos, verified against the live UI — not assumed.

## Method & primary sources

- Live page rendered and screenshotted (camofox browser). Evidence artifacts:
  - Hero: `/home/dietpi/.hermes/cache/screenshots/browser_screenshot_add23c28.png`
  - Experiences tiles: `/home/dietpi/.hermes/cache/screenshots/browser_screenshot_3b5abb1e.png`
  - Photo contact sheet: `/home/dietpi/.hermes/cache/scratch/main_photos_montage.jpg`
- Contrast measured with the WCAG 2.1 relative-luminance formula (perceptual sRGB linearization; ratio = (L1+0.05)/(L2+0.05)); run in `scratch/contrast.py`.
- Web best-practice retrieval was **unavailable** this session (search provider misconfigured), so external citations are limited to standards referenced by name (W3C WCAG). Primary evidence is the live site + the client's own photos, which is the correct source for a "does the theme fit these images" question.

## Findings — current theme vs. current images

**Contrast (measured, WCAG):**

| Text / bg pair | Ratio | AAA (≥7) | AA normal (≥4.5) |
|---|---|---|---|
| ivory `#f5f1e8` on pure black `#0a0a0a` | 17.6 | ✅ | ✅ |
| ivory on `#121110` | 16.7 | ✅ | ✅ |
| muted `#a89e8d` on black | 7.5 | ✅ | ✅ |
| muted-2 `#6f685c` on black | **3.6** | ❌ | ❌ |
| gold `#d4af37` on black | 9.4 | ✅ | ✅ |
| black on gold-soft button | 12.2 | ✅ | ✅ |
| *Option-C base* ivory on espresso `#14100c` | 16.8 | ✅ | ✅ |
| *Option-C* gold on espresso | 9.0 | ✅ | ✅ |
| *Option-C* blush `#d99a8a` on espresso | 8.1 | ✅ | ✅ |

Reading: the black-and-gold system is already strongly accessible. Only `muted-2` (meta/timestamp text) dips below AA. Option C's warm espresso base is accessibility-neutral — it does not trade anything away.

**Photo fit (verified on the live page, not from thumbnails):**

| Photo | Fit on black+gold | Verified note |
|---|---|---|
| hero (bright mandap) | **OK** | Existing `brightness(0.5)` scrim already pulls it into low/mid tones; no glare. Minor top-corner seam only. |
| cultural | ✅ warm-gold | Cohesive. |
| traditional / stage | ✅ warm-gold | Best fits (gold drapery, brass, candles). |
| team1 (brass + petals on dark) | ✅ | Ideal dark+gold. |
| team4 (gold Ganesha on dark) | ✅ | On-theme. |
| team2 (white banquet) | ⚠️ bright | Bright interior; handled by scrim but least warm. |
| **intimate** (white/purple ballroom) | ⚠️ partial | Gold-tan room coheres; **white skirt + pale-purple figure** are the off-key cool/light tones. |
| **destination** (green + blown white sky) | ❌ clash | Saturated green + white sky; no gold, no black. **Worst thematic fit.** |

**Icon system (verified):** essentially none today — one line heart on IG tiles, a `→` text arrow (process row), a serif `+` (FAQ), `★` chars (testimonials), a 4.6 KB raster logo. No coherent icon set across services/process/stats/contact.

## Option evaluation against the evidence

- **A — keep black+gold, add a grading layer.** Directly fixes the two verified off-key photos (Destination, Intimate) with a warm-gold grade/overlay; keeps the already-working dark-luxury identity and the hero's proven scrim. **Highest signal-to-risk. Matches the ask ("theme must fit the images").**
- **B — dual-tone (dark + light photo sections).** Helps Destination/Intimate by putting them on a light surface, but splits one luxury identity into two palettes; bigger structural change than the problem warrants.
- **C — warm espresso re-key `#14100c` + blush + gold grade.** Accessible (verified), and blush ties into the rose-petal/sari warmth, but the pure-black base is already working; this is a *nice-to-have warmth* layer, not the core fix.

## Verified recommendation

**A as the core fix, with C's warmth as an optional enhancement, plus the icon set.**

1. Keep the black-&-gold system (Option A) — the evidence shows it already works for the hero and the warm-gold photos.
2. Add a consistent **warm-gold grade / overlay** to the two off-key photos (Destination, Intimate) so green/white/purple pull toward the gold key. (Same technique the hero already uses.)
3. Optional: nudge base to warm espresso `#14100c` + a **blush `#d99a8a`** secondary accent (from the sari/rose petals) — C warmth, accessibility-neutral.
4. Add a coherent **thin-line gold inline-SVG icon set** (single ~1.5 px stroke, `currentColor`) across services / process / stats / contact / section markers; fix `muted-2` contrast (lighten to ≥ 4.5:1).
5. Feather the hero top edge into the black to remove the corner "dark-rectangle" seam.

## Open items

- Whether to include step 3 (espresso + blush) or keep pure black — a taste call, not a fit call.
- Confirm inline-SVG icons are acceptable for the static export (no CDN).

## Sources

- WCAG 2.1 contrast & relative-luminance (W3C): https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html
- Live site + client photos (rendered 2026-12-29). Screenshot and contact-sheet paths above.

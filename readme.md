# N'kisi Design System

## Context & sources
This project was ported from an uploaded export, `uploads/N'kisi Design System/` (N'kisi Design System.zip). Exploratory iteration pages from that export (root `*Iterations.html`, `Website.html`, `downloads/nkisi-mern.zip`) were left in `uploads/` and not carried into the system.

The only source provided was a single logo file: `uploads/nkisi.png` (copied to `assets/nkisi-lockup.png`). No codebase, Figma, product screenshots, copy, or font files were supplied. Everything beyond the logo — palette ramps, type pairing, components — is **derived** from the mark and should be treated as a proposal until confirmed.

**What the mark tells us:** a low-poly, faceted parrot head built from translucent cyan/teal planes (≈85% opacity), a small Celtic-style triquetra knot on the wing, a hexagonal eye, and a wordmark "N'kisi" — angular, outline-style "N" with an apostrophe, slab-serif "kisi" in cyan, framed by thin diagonal strokes. The wordmark is white, so the lockup is designed for **dark grounds**. The name references *nkisi* (Kongo spirit/power objects), suggesting a culturally-rooted, story-carrying brand. Product/industry is unknown.

**Company (from https://nkisi.in/):** N'kisi Global Consulting (formerly N'kisi Institute of Training, founded 2020 by Ajith Selvaraju, India) — HR & business consulting, brand strategy, corporate outbound training, leadership development and organizational transformation for companies and academic institutions. The logo is a tribute to N'kisi, the African grey parrot famed for its vocabulary.

**UI kits:** `ui_kits/website/` — redesigned marketing site using nkisi.in content.

## Index
- `styles.css` — entry point (imports only)
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `base.css`
- `assets/` — `nkisi-lockup.png` (full), `nkisi-mark.png` (parrot only), `nkisi-wordmark.png` (wordmark only; cropped programmatically from the lockup)
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Shape, Brand)
- `components/` — React primitives (below), each with `.jsx`, `.d.ts`, `.prompt.md`, one card per folder
- `ui_kits/website/` — marketing site (`index.html`, `Site.jsx`)
- `thumbnail.html`, `SKILL.md`

## Components
Standard set (no source inventory existed):
- **core/** — Button, IconButton, Badge, Tag, Card
- **forms/** — Input, Select, Checkbox, Radio, Switch
- **navigation/** — Tabs
- **feedback/** — Dialog, Toast, Tooltip

## CONTENT FUNDAMENTALS
No product copy was provided; these are proposed defaults consistent with the mark.
- **Voice:** calm, grounded, quietly mythic. Speak plainly; let the name carry the mystique — don't pile on mystical language.
- **Person:** address the reader as **you**; the brand speaks as **we** sparingly.
- **Casing:** Sentence case for headings, buttons and labels ("Begin your collection", not "Begin Your Collection"). Uppercase only for eyebrows/badges (tracked +0.16em).
- **Length:** short headlines (≤7 words), one-idea sentences. Buttons are verbs: "Begin", "Save", "Archive".
- **Brand name:** always "N'kisi" with the apostrophe and capital N; never "NKISI" or "Nkisi" in running text.
- **Emoji:** not used. Unicode only for functional glyphs (× close, → in rare inline links).
- **Examples:** headline "Every facet holds a story" · empty state "Nothing here yet. Add your first object." · error "Upload failed. Try again." · toast "Saved — collection updated."

## VISUAL FOUNDATIONS
- **Color:** dark-first. Page `--ink-900` (#0C1618), surfaces step up through ink-800/700/600. One accent: brand cyan `--teal-400` #44E0E2, with deep teal #15828D and pale #BAF4F4 taken directly from the mark's facets. Cyan is for primary actions, focus, links and small highlights — never large flat fills behind text. Semantic green/amber/red are warm-shifted to sit beside teal.
- **Type:** Display = Zilla Slab (echoes slab "kisi"), semibold, tight leading. UI/body = Manrope. Code = JetBrains Mono. Eyebrows are 11px bold uppercase, tracked.
- **Spacing:** 2/4-based scale to 32, then 40/56/72/96. Controls 30/38/46. Generous section spacing; dense controls.
- **Corners:** near-square (2px default). The signature is a **single chamfered corner** (bottom-right cut, 6/10/18px) on filled elements — primary buttons, badges, dialogs — echoing the mark's facets. Outlined elements (cards, inputs) stay plain-square.
- **Borders:** 1px hairlines in ink-600/500; cyan/teal-600 on hover/focus/selected.
- **Shadows:** a faint 1px inset top highlight + deep soft drop (`--shadow-1..3`). Focus = 3px cyan glow ring.
- **Backgrounds:** solid ink. Imagery: the mark itself, cropped large and bled off an edge. No gradients, no patterns, no hand-drawn illustration, no redrawn facet decoration.
- **Transparency & blur:** the mark is translucent; in UI, transparency is used for subtle accent fills (12–20% cyan) and the modal overlay (ink at 72% + 4px blur). Nowhere else.
- **Imagery vibe:** cool, high-contrast; teal/cyan highlights on near-black. Photography (if any) should be dark, cool and slightly desaturated.
- **Animation:** quick and decisive — 120/180/280ms on `cubic-bezier(.2,.8,.2,1)`. Fades and short slides; no bounce, no spring overshoot.
- **Hover:** primary lightens (teal-300); secondary steps up a surface; ghost gains a 12% cyan fill; cards get teal border + shadow-2.
- **Press:** primary darkens (teal-500); no shrink/scale.
- **Cards:** surface-1, 1px ink-600 border, 2px radius, shadow-1; optional 3px cyan top rule for emphasis. Never colored left-border cards.
- **Layout:** 1200px container, 24px gutters; sticky headers are flat surface-1 with a hairline bottom border.

## ICONOGRAPHY
No icon assets were provided. **Substitution: [Lucide](https://lucide.dev) via CDN** (`https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`) — thin 2px strokes and sharp joins match the mark's linework. Use at 16/20px in `currentColor`; cyan only when active. No emoji, no icon font, no PNG icons. The triquetra and hexagon from the mark are brand symbols, not UI icons — don't redraw them.

## Fonts
**Substitution flagged:** no font files supplied. Zilla Slab, Manrope and JetBrains Mono load from Google Fonts (`tokens/fonts.css`). Replace with the real wordmark/brand fonts when available.

## Intentional additions
- None beyond the standard component set (required because no source inventory existed).

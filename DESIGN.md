---
name: Roydon Tay Kaiying — Personal Showcase & Writing
description: Focused single-column research monograph and project showcase with calm mineral alabaster light mode and charcoal-slate dark mode.
colors:
  mineral-petrol: "oklch(42% 0.095 224)"
  mineral-petrol-deep: "oklch(34% 0.09 224)"
  mineral-petrol-soft: "oklch(92.5% 0.024 224)"
  mineral-petrol-dark: "oklch(72% 0.095 214)"
  mineral-petrol-dark-soft: "oklch(25.5% 0.035 222)"
  alabaster-ground: "oklch(97.8% 0.004 230)"
  stone-surface: "oklch(94.8% 0.007 230)"
  stone-surface-hover: "oklch(92.8% 0.01 230)"
  slate-ink: "oklch(20% 0.015 240)"
  slate-ink-secondary: "oklch(39% 0.015 240)"
  slate-muted: "oklch(50% 0.014 238)"
  mineral-rule: "oklch(88.5% 0.009 235)"
  mineral-rule-strong: "oklch(76% 0.014 235)"
  night-slate-ground: "oklch(16.5% 0.011 245)"
  night-slate-surface: "oklch(20.5% 0.013 245)"
  night-slate-ink: "oklch(92.5% 0.008 230)"
  night-slate-ink-secondary: "oklch(76.5% 0.011 235)"
  night-slate-muted: "oklch(63% 0.012 235)"
  night-slate-rule: "oklch(28.5% 0.014 242)"
typography:
  display:
    fontFamily: "\"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(1.5rem, 1.8vw + 1rem, 1.95rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  article-title:
    fontFamily: "\"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(1.75rem, 2.6vw + 0.85rem, 2.45rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  section-heading:
    fontFamily: "\"Source Serif 4\", Georgia, \"Times New Roman\", serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "\"Public Sans\", ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "0.96875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "\"Public Sans\", ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
  tabular-mono:
    fontFamily: "\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "6px"
  md: "10px"
  pill: "999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "36px"
  2xl: "52px"
components:
  nav-bar:
    backgroundColor: "{colors.alabaster-ground}"
    textColor: "{colors.slate-ink}"
    height: "56px"
  theme-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.slate-ink-secondary}"
    rounded: "{rounded.sm}"
    padding: "0 10px"
    height: "36px"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.slate-ink-secondary}"
    rounded: "{rounded.sm}"
    padding: "0 10px"
    height: "28px"
  filter-chip-active:
    backgroundColor: "{colors.mineral-petrol-soft}"
    textColor: "{colors.mineral-petrol}"
    rounded: "{rounded.sm}"
    padding: "0 10px"
    height: "28px"
  index-row:
    backgroundColor: "transparent"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.sm}"
    padding: "13px 10px"
  index-row-hover:
    backgroundColor: "{colors.stone-surface}"
    textColor: "{colors.mineral-petrol}"
    rounded: "{rounded.sm}"
    padding: "13px 10px"
  badge-paper:
    backgroundColor: "{colors.mineral-petrol-soft}"
    textColor: "{colors.mineral-petrol}"
    rounded: "{rounded.sm}"
    padding: "1px 7px"
---

# Design System: Roydon Tay Kaiying — Personal Showcase & Writing

## Overview

**Creative North Star: "The Bound Field Monograph"**

This design system treats Roydon Tay Kaiying's website as a calm, focused research index and reading monograph rather than a loud marketing portfolio. Every screen fits inside a disciplined reading column with restrained typographic scale, hairline dividers, and flat tonal hover surfaces so visitors can grasp projects, writeups, reflections, research papers, and one-line experience in a single glimpse.

The system explicitly rejects full-viewport hero cards, giant display stat bars, saturated full-bleed color bands, decorative glass blur, and uniform multi-card grids. Character comes from optical serif headings, precise mineral-tinted neutrals across both light and dark modes, and crisp tabular alignment for dates and academic figures.

**Key Characteristics:**
- Single-column focused spine (`760px` on Home and `/articles`, expanding to `980px` on `/articles/[slug]` only when a sticky table of contents accompanies the reading column).
- Cool mineral alabaster light ground and deep charcoal-slate dark ground, paired with one restrained Prussian petrol accent used at under 10% surface coverage.
- Flat ruled index rows replacing heavy bordered cards across the home showcase and `/articles`.
- Optical serif headings (`Source Serif 4`) paired with neutral sans body (`Public Sans`) and tabular monospace (`JetBrains Mono`) restricted strictly to dates, GPA figures, and code.

## Colors

A restrained cool-mineral neutral palette paired with a single scholarly Prussian petrol accent, supporting both light and dark themes with ≥4.5:1 text contrast across all body and muted metadata roles.

### Primary
- **Mineral Petrol** (`mineral-petrol` light / `mineral-petrol-dark` dark): Used sparingly for active interactive affordances, inline links, paper badge text, active filter chips, focus rings, and text selection washes.
- **Mineral Petrol Soft** (`mineral-petrol-soft` light / `mineral-petrol-dark-soft` dark): Subtle tonal fill for the `Paper` badge and active tag filter chip.

### Neutral
- **Alabaster Ground / Night Slate Ground** (`alabaster-ground` / `night-slate-ground`): Primary page canvas and opaque sticky navigation bar background.
- **Stone Surface / Night Slate Surface** (`stone-surface` / `night-slate-surface`): Quiet tonal wash for index row hover states, code blocks, and mobile TOC drawers.
- **Slate Ink / Night Slate Ink** (`slate-ink` / `night-slate-ink`): Primary headings, titles, and organization names.
- **Slate Ink Secondary / Night Slate Ink Secondary** (`slate-ink-secondary` / `night-slate-ink-secondary`): Bio prose, showcase summaries, experience one-liners, and navigation links.
- **Slate Muted / Night Slate Muted** (`slate-muted` / `night-slate-muted`): Tabular dates, tags, colophon copy, and subtle navigation back-links.
- **Mineral Rule / Night Slate Rule** (`mineral-rule` / `night-slate-rule`): Fine `1px` hairlines dividing page sections, index rows, and header/footer boundaries.

### Named Rules
**The Ten-Percent Petrol Rule.** Reserve Mineral Petrol exclusively for links, active states, focus rings, and the paper type badge; never paint full-width bands, backgrounds, or decorative borders in the accent color.

**The Opaque Mineral Chrome Rule.** Keep navigation bars, surfaces, and headers solidly painted in the ground token; never apply decorative translucency or `backdrop-filter` blur over flat monograph grounds.

## Typography

**Display & Section Font:** Source Serif 4 (optical sizes `8..60`, with Georgia fallback)
**Body & Interface Font:** Public Sans (with system sans fallback)
**Tabular & Code Font:** JetBrains Mono (with system monospace fallback)

**Character:** Optical serif headings carry quiet editorial weight at compact sizes without poster drama, while Public Sans keeps dense one-liners, summaries, and long-form technical articles effortlessly legible.

### Hierarchy
- **Display (`h1` on Home & `/articles`)** (weight `500`, `clamp(1.5rem, 1.8vw + 1rem, 1.95rem)`, line-height `1.15`, tracking `-0.02em`): Names the person or index page cleanly in the opening viewport.
- **Article Title (`h1` on `/articles/[slug]`)** (weight `500`, `clamp(1.75rem, 2.6vw + 0.85rem, 2.45rem)`, line-height `1.15`): Leads long-form writeups above a `68ch` reading measure.
- **Section Heading (`h2`)** (weight `500`, `1.1875rem` / `19px`, line-height `1.25`, tracking `-0.015em`): Distinct Source Serif 4 anchors separating Showcase, Experience, and Education without kickers or eyebrows.
- **Body & Row Titles** (Public Sans, weight `400`/`500`, `0.96875rem` / `15.5px`, line-height `1.6`): Primary reading voice capped at `66ch`–`68ch` measure.
- **Compact Index & One-Liner Copy** (Public Sans, weight `400`/`600`, `0.855rem`–`0.875rem`, line-height `1.5`): Experience and education one-liners, showcase summaries, and navigation links.
- **Tabular & Code** (JetBrains Mono, weight `400`, `0.75rem`–`0.85rem`, `tabular-nums`): Strictly dates (`May–Aug 2026`), GPA (`4.58 / 5.00`), and Markdown code blocks.

### Named Rules
**The Earned Monospace Rule.** Use JetBrains Mono only for tabular dates, numeric GPA figures, and code—never for decorative badges, tag chips, or headings.

**The No-Kicker Rule.** Let headings speak at their own scale without uppercase eyebrow labels or sequential section numbers (`01 / 02`) above them.

## Layout

All primary browsing routes (`/` and `/articles`) share a centered `760px` (`--container`) column with `24px` desktop gutters (`16px` under `40rem`). Vertical rhythm stays compact (`36px` top padding between hairline-divided sections, `52px` bottom breathing room) so desktop visitors see the compact intro, the Projects & Writing showcase, and Experience one-liners above or near the first fold.

On `/articles/[slug]`, pages with headings widen to `980px` (`--container-reading`) to host a `200px` sticky Table of Contents beside a `68ch` prose column; below `56rem`, the TOC collapses into an inline disclosure drawer. Below `40rem`, the intro portrait and name pair on one row above full-width bio copy, experience/education dates tuck neatly below their one-liner, and the theme toggle condenses to icon-only.

## Elevation & Depth

The system is flat by default. Hierarchy comes from spacing, hairline `1px` mineral rules, and subtle tonal surface shifts (`stone-surface` / `night-slate-surface`) on hover rather than drop shadows or card elevation.

### Shadow Vocabulary
- **Popover Shadow** (`box-shadow: 0 10px 28px oklch(20% 0.015 240 / 0.12)` light; `0 14px 36px oklch(8% 0.01 245 / 0.45)` dark): Reserved strictly for floating utility overlays (`ArticleTypeTuner` panel and trigger).

### Named Rules
**The Flat Monograph Rule.** Content surfaces sit flush on the paper ground with `1px` hairlines and tonal hover washes; shadows appear only on genuinely floating overlays.

## Shapes

Restrained crisp geometry throughout: `6px` (`--radius-sm`) for interactive controls, filter chips, badges, code blocks, and hovered index rows; `10px` (`--radius-md`) for photographic frames (`68×68px` intro portrait and article covers). Portrait photography stays rectangular with a `1px` mineral border rather than a circular mask. All UI icons are authored `16×16` inline SVGs with uniform `1.5px` round strokes (`Icons.jsx`), replacing Unicode arrows and glyphs.

## Components

Every component prioritizes scanability, keyboard accessibility, and low visual weight.

### Navigation Bar
- **Character:** Slim `56px` opaque sticky bar aligned to the `760px` column with a bottom `1px` hairline.
- **Anatomy:** `Source Serif 4` wordmark (`Roydon Tay`) on the left; concise `Public Sans` links (`Projects`, `Writing`, `Experience`) and bordered `ThemeToggle` (`36px` tall, `6px` radius, drawn Sun/Moon SVG + text label hidden on mobile) on the right.

### Compact Intro
- **Character:** Editorial masthead folding portrait, bio, and external profiles into a single above-the-fold lockup.
- **Anatomy:** `68×68px` rectangular portrait (`10px` radius, `1px` hairline) beside `Source Serif 4` name, two-line `Public Sans` bio, and underlined inline links (`GitHub`, `LinkedIn`) with animated `1.5px` directional SVG arrows (`+1.5px, -1.5px` hover nudge at `140ms cubic-bezier(0.16, 1, 0.3, 1)`).

### Ruled Showcase Index Row
- **Character:** Signature showcase unit replacing giant cards across Home and `/articles`.
- **Anatomy:** Full-row anchor separated by bottom `1px` hairlines (`-10px` horizontal bleed with `13px 10px` padding, `6px` radius) shifting to `stone-surface` on hover while the title and arrow tint to `mineral-petrol`. Left column carries title, optional `Paper` tonal badge (`Public Sans`, `mineral-petrol-soft`), concise summary, and subtle tag text; right column aligns tabular date and directional SVG icon.

### Tag Filter Chips
- **Character:** Flat, understated `28px` filter buttons (`6px` radius, `1px` hairline border).
- **States:** Default transparent with `slate-ink-secondary`; hover shifts to `stone-surface`; active (`aria-pressed="true"`) uses `mineral-petrol-soft` fill with `mineral-petrol` text.

### One-Liner Rows (Experience & Education)
- **Character:** Single-line desktop career and education ledger with right-aligned tabular date ranges (`May–Aug 2026`, `Aug 2023–Present`).
- **Anatomy:** Bold organization (`Public Sans` 600), middot separator, role/degree, concise factual summary (with underlined petrol inline link where verified), and right-aligned `JetBrains Mono` en-dash period.

### Quiet Colophon Footer
- **Character:** Minimal `1px`-ruled closing line within the `760px` spine pairing identity/location on the left with `GitHub`, `LinkedIn`, and `Atom Feed` links on the right.

## Do's and Don'ts

### Do:
- **Do** keep the home page scannable inside the `760px` single-column spine with one-line desktop rows for Experience and Education.
- **Do** use drawn `1.5px`-stroke inline SVG icons from `Icons.jsx` and typographic en-dashes (`–`) for date ranges.
- **Do** maintain full light and dark parity using the semantic OKLCH tokens in `src/styles/tokens.css`, including custom `::selection`, `caret-color`, `:focus-visible`, and `scrollbar-color`.
- **Do** surface visitor-facing copy and live paths (NeurIPS paper, GitHub) whenever dynamic Notion entries are empty.

### Don't:
- **Don't** reintroduce full-viewport heroes, multi-column card grids, stat-bar metric templates, or saturated full-bleed footer bands.
- **Don't** apply `JetBrains Mono` to badges, tags, prose, or headings; reserve it strictly for dates, GPA figures, and code.
- **Don't** add eyebrow kickers, section numbers, backdrop blur chrome, or circular portrait masks.
- **Don't** expose internal CMS setup instructions (e.g., Notion publishing prompts) to site visitors.

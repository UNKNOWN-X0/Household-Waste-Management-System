---
name: Household Waste Management System
description: A Thai-English household sorting guide that reads like a well-made sign taped above the bins.
colors:
  ink-green: "#3b6d11"
  ink-green-deep: "#27500a"
  green-tint: "#eaf3de"
  bin-hazard: "#b4520e"
  bin-organic: "#2e7d32"
  bin-recycle: "#f0b400"
  bin-general: "#1f5aa6"
  not-red: "#8a2a2a"
  ink: "#1a1a18"
  muted: "#5f5e5a"
  faint: "#686761"
  paper: "#f9f8f5"
  card-white: "#ffffff"
  stone: "#f1efe8"
  hairline: "rgba(0, 0, 0, 0.1)"
typography:
  display:
    fontFamily: "Sarabun, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Sarabun, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
  bin-name:
    fontFamily: "Sarabun, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Sarabun, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 600
  body:
    fontFamily: "Sarabun, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  note:
    fontFamily: "Sarabun, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Sarabun, sans-serif"
    fontSize: "14px"
    fontWeight: 600
  mono:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "12px"
    fontWeight: 500
rounded:
  sm: "6px"
  card: "14px"
  pill: "999px"
  circle: "50%"
spacing:
  card-pad: "1.25rem"
  head-pad: "1.25rem 1.5rem"
  part-gap: "3.5rem"
  container: "1100px"
components:
  button-primary:
    backgroundColor: "{colors.ink-green}"
    textColor: "{colors.card-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  button-primary-hover:
    backgroundColor: "{colors.ink-green-deep}"
  rail-item:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "4px 14px"
    height: "40px"
  rail-item-current:
    backgroundColor: "{colors.ink-green}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.pill}"
  card:
    backgroundColor: "{colors.card-white}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  bin-card-head:
    textColor: "{colors.card-white}"
    typography: "{typography.bin-name}"
    padding: "{spacing.head-pad}"
  finder-input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  part-number:
    backgroundColor: "{colors.ink-green}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.circle}"
---

# Design System: Household Waste Management System

## Overview

**Creative North Star: "The Kitchen Sign"**

The site should feel like a well-made sign taped above the bins: plain, warm and practical. The four bin colours from Thailand's Pollution Control Department do the talking, because at the bin the colour is the instruction. Everything else stays quiet: off-white paper, near-black ink, one green for actions, hairline borders and no decoration that a printed sheet could not carry.

Both phases are one site. Phase 1 (the owner's four bins) set the look and Phase 2 (five Thai streams) follows it: one scrolling page with a page intro (a Thai title over its English line), a rail of numbered pill links under it, numbered parts separated by hairlines, and bin cards whose coloured head names the bin in Thai first. Pages are read on a phone in a kitchen and printed for the wall, so every pattern has to survive 390 px and paper.

Content carries its evidence. Short claims sit in the text with their source linked inline; longer reasoning folds away in a `details` panel. Numbers that change carry a date.

**Key Characteristics:**
- Thai first, English beneath, at every level from page title to list item.
- Bin colours only for bins: card heads, dots and bin-specific accents.
- One green for interface actions and the current place.
- Flat surfaces: a hairline border, never border plus shadow.
- Prints in colour; the print view keeps only what goes on the wall.

## Colors

A quiet paper-and-ink base with four loud, official bin colours and one working green.

### Primary
- **Working Green** (ink-green): links, the primary button, the current rail item, part numbers and the top-nav selected state. It means "you can act here" or "you are here".
- **Deep Working Green** (ink-green-deep): hover on the primary button.
- **Sprout Tint** (green-tint): the selected top-nav tab background.

### Secondary
- **Hazard Orange** (bin-hazard): the hazardous bin and stream 5. White text on it passes 4.5:1.
- **Food Green** (bin-organic): the organic bin and stream 1.
- **Sell Yellow** (bin-recycle): the recyclables bin and streams 2 and 3. Text on it is near-black ink, never white.
- **Truck Blue** (bin-general): the general bin and stream 4.
- **Not-This Red** (not-red): the "ห้ามทิ้ง · Not this" label and its cross marks only.

### Neutral
- **Ink** (ink): body text and headings.
- **Muted** (muted): English sublines, notes, table heads, "where it goes" text.
- **Faint** (faint): footer and least important metadata; still 4.5:1 on paper.
- **Paper** (paper): page background and the finder input.
- **Card White** (card-white): cards, rail pills, the finder panel.
- **Stone** (stone): table head and row hover.
- **Hairline** (hairline): every border and part divider.

### Named Rules
**The Bin Colour Rule.** The four PCD colours mean bins and nothing else. Never use them for buttons, links, highlights or decoration; a reader must be able to trust that orange always means hazardous.

**The One Green Rule.** Interface state uses Working Green only. Food Green is a bin; Working Green is a control.

**The Named Colour Rule.** Bin colours are applied by name (`data-bin="organic"`, `.bin-organic`), never as inline hex in markup.

## Typography

**Body Font:** Sarabun (self-hosted, Thai, Latin and Latin-extended subsets)
**Label/Mono Font:** IBM Plex Mono (self-hosted), for measurements and the top-nav phase prefix only

**Character:** Sarabun is the everyday Thai government and school face, so the page reads as familiar and official without being cold. One family carries every level; hierarchy comes from size and weight.

### Hierarchy
- **Display** (600, 2.5rem, 1.15): the page title, one `h1` per phase, Thai line with the English line beneath in Muted at 1.35rem / 400.
- **Headline** (600, 1.5rem, 1.3): part headings (`h2`), with a Working Green number badge when parts are a sequence.
- **Bin name** (700, 26px, 1.2): the Thai bin name in a bin card head, English beneath at 17px.
- **Title** (600, 1.15rem): sub-headings inside a part and card headings (cards use 15px).
- **Body** (400, 16px, 1.65): running text, measure kept under about 75 characters (notes and intros capped at 60ch).
- **Note** (400, 15px, 1.6): section intros (`section-sub`), source notes, "where it goes".
- **Label** (600, 14px, uppercase for Latin): "ทิ้งได้ · Put in", "ห้ามทิ้ง · Not this", table heads (not uppercase).

### Named Rules
**The Thai First Rule.** Every bilingual pair puts Thai first and larger; the English line is the gloss. Thai runs carry `lang="th"`, which gives them slightly more size and leading for stacked marks.

**The No Costume Rule.** Monospace appears only for measurements and the phase prefix in the top nav. Never for eyebrows, table heads or decoration.

## Layout

A single centred column (max 1100 px, 1.5 rem side padding). Each phase opens with a page intro, then the rail, then its parts. Parts are separated by a hairline and 3.5 rem of space, with 2.25 rem of padding above the heading. Both phases use the same skeleton: `section.part` with an `h2.part-h` (number badge, Thai, then the English name), an optional `.section-sub`, then `.part-sub` blocks headed by an `h3.part-sh`, cards, bin cards and data tables. Phase 1 has five parts and an unnumbered Sources appendix; Phase 2 has seven (Overview, Streams, Food, Outlets, Household, Roadmap, Labels). In-page targets keep `scroll-margin-top` clear of the sticky headers.

Grids collapse by available width, not by breakpoint lists: bin cards in two columns (one under 700 px), information cards with a 360 px minimum. Tables become one labelled card per row at 700 px and below. Nothing scrolls sideways at 390 px.

Each phase's rail sits in a sticky bar under the 52 px top nav; in-page targets keep `scroll-margin-top` (128 px) clear of both. On phones a "Top" button appears once part 2 is in view. Print hides the nav, rail, finder, questions and anything marked `no-print`. A `[data-print]` button prints its panel, or, when it sits inside a part (Phase 2 Labels), only that part.

## Elevation & Depth

Flat. Surfaces are separated by a 1 px Hairline border and a white-on-paper tonal step; there are no shadows (`--shadow: none`). Bin cards use a 2 px border in their bin colour instead. Depth comes only from the sticky headers, which sit on a solid background.

### Named Rules
**The One Edge Rule.** A surface gets a border or nothing. Never a border plus a shadow, and never a coloured bar down one side.

## Shapes

Gently rounded cards (14 px) for bin cards, information cards, questions, the finder panel and tables. Small controls (the primary button, inputs) use 6 px. Pills (999 px) only for rail items. Circles only for part-number badges and colour dots. The drop-off stream reuses the Sell Yellow card with a dashed border: same colour, its own bag.

## Components

### Buttons
- **Shape:** gently rounded (6 px).
- **Primary:** Working Green with white Sarabun 600 15 px, 10 px by 18 px padding. Used for "Print this guide".
- **Hover / Focus:** Deep Working Green on hover; a 2 px Working Green outline offset 2 px on keyboard focus.

### Rail
The one in-page navigation pattern, on both phases: a list of links to parts, with scroll-spy. There are no sub-tabs; a phase never shows one part at a time.
- **Style:** white pills, Hairline border, 40 px tall (36 px on phones), Sarabun 15 px. On desktop the pills wrap; on phones (700 px and below) they stay in one row that scrolls sideways, and the current pill is scrolled into view.
- **States:** hover turns the border Working Green; the current item (`aria-current`) is filled Working Green with white 600 text.
- **Sequence:** when the targets are ordered parts, each pill leads with the part's number badge (Phase 2 has seven, all numbered); an appendix (Phase 1's Sources) follows without a number.
- **Scroll-spy:** for in-page parts, the part under the bar is marked `aria-current` as you scroll; the URL changes only when a pill is clicked.

### Phase 2-only components
Phase 1 has no equivalent for these, so Phase 2 keeps its own: the **printable label** (a bin card whose list is Thai only, with a "where" line, in Labels), the **bag tag** (`.bag-tag` in a `.tag-grid`, Labels), the plain **stream card** (a bin card with bin-coloured dots instead of Thai-over-English items, in Streams) and the **compare table** (In Germany / In Thailand / In this plan, in Overview). Everything else on Phase 2 uses the Phase 1 parts, cards, tables, notes and checklists.

### Cards / Containers
- **Corner Style:** 14 px.
- **Background:** Card White on Paper.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1 px Hairline.
- **Internal Padding:** 1.25 rem.
- Cards hold reference content; they are never the page structure, and never nested.

### Bin card (signature)
The core component in both phases.
- **Head:** filled with the bin colour; drawn SVG bin icon (one stroke family), a size and place line in uppercase 13 px, the Thai name in Bin name type, the English name beneath. Sell Yellow heads use Ink text.
- **Body:** "ทิ้งได้ · Put in" label and list (Phase 1: Thai item over English; Phase 2: plain list with bin-coloured dots), an optional tip, "ห้ามทิ้ง · Not this" in Not-This Red with cross marks, then either `details` panels ("Where it goes, and why", "The evidence") or a "Where it goes" line pinned to the card foot.
- **Border:** 2 px in the bin colour; dashed for the drop-off stream.

### Inputs / Fields
- **Style:** Paper background, 2 px Hairline border, 6 px radius, Sarabun 17 px.
- **Focus:** border turns Working Green.

### Questions
Collapsible `details` cards with a 600-weight summary, one per objection, each answer sourced.

### Bar chart
For a comparison of a few values (part 5's recycling rates).
- **Build:** an HTML table drawn as bars, inside a `figure` whose caption states the finding in bold. It is its own table view, wraps at any width and prints.
- **Marks:** one series, one colour (Muted), 14 px bars with a 4 px rounded end, the value in Ink right after the bar's end, tabular numbers. No legend, no gridlines.
- **Labels:** the row header carries place, year in Muted, and context on a second line.
- **Phones:** each label sits above its bar so the bar gets the full width.
- **Honesty:** a note under the chart names differing definitions and the sources, and says what was left out and why.
- **Colour:** never a bin colour and never Working Green; a chart is content, not a bin or a control.

### Navigation
The top nav is a solid, sticky white bar (no blur) with the Thai site name and two phase tabs ("PHASE 1 4 Bins", "PHASE 2 5 Streams"); the selected tab gets a Sprout Tint background and Working Green text.

### Language switch
At the right end of the top nav, after a hairline: two text buttons, "ไทย" and "EN", each at least 44 px square, styled like the phase tabs (Muted text; the pressed one has the Sprout Tint background and Working Green 600 text; `aria-pressed` carries the state). The choice is saved and sets `<html lang>`. On phones the phase tabs tighten (6 px padding, 11 px prefix) so both phases and both buttons fit at 390 px.

**Thai mode.** Where English mode shows a Thai line with its English gloss (headings, bin names, bin card labels, the bag names), Thai mode shows the Thai once and drops the gloss. Body text is plain Thai at the same sizes; the Thai size and leading bump applies to the element that carries `lang="th"`, never to `<html>`. The owner's bilingual item lists keep their English glosses in both modes.

## Do's and Don'ts

### Do:
- **Do** open each phase with the page intro: Thai `h1`, English line beneath, one paragraph.
- **Do** put new in-page navigation in the rail, and new bins or streams in the bin card.
- **Do** link a source inline for every figure, and date every price and fee.
- **Do** check every change at 390 px in WebKit and Chromium, and in print.
- **Do** draw icons as SVG in the bin-icon stroke style.

### Don't:
- **Don't** put a small label above a heading (the old "PHASE 1 · IN USE NOW" tags are gone for this reason).
- **Don't** build hero-metric rows of big numbers with small labels; put the figure in the sentence with its source.
- **Don't** use emoji or Unicode symbols as icons.
- **Don't** use a bin colour for anything that is not that bin.
- **Don't** give a surface both a border and a shadow.
- **Don't** load anything from outside the site; fonts and images are self-hosted.

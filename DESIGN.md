---
name: AppVibe Studio Homepage
description: Optical project-viewing desk and editorial chapters for the Indonesian and English homepage.
colors:
  petrol: "#102b2e"
  optical-mint: "#baf6e8"
  headline-teal: "#26695c"
  focus-teal: "#1a7065"
  hero-paper: "#f7fbf8"
  chapter-paper: "#edf9f5"
  white: "#fff"
  hero-copy: "#395552"
  chapter-copy: "#365c59"
  deck-secondary: "#bed9d2"
  chapter-rule: "#a6c7bf"
  consult-hover: "#23594f"
  closing-hover: "#225052"
  selector-hover: "#82aba1"
typography:
  display:
    fontFamily: "Onest, 'Public Sans', sans-serif"
    fontSize: "clamp(2.35rem, 5.1vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 1.015
    letterSpacing: "-.04em"
  headline:
    fontFamily: "'Public Sans', 'Plus Jakarta Sans', Inter, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.5rem, 5.3vw, 5.25rem)"
    fontWeight: 650
    lineHeight: 0.99
    letterSpacing: "-.039em"
  title:
    fontSize: "clamp(1.55rem, 3vw, 2.55rem)"
    fontWeight: 650
    lineHeight: 1.07
    letterSpacing: "-.035em"
  body:
    fontFamily: "'Public Sans', 'Plus Jakarta Sans', Inter, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1rem, 1.6vw, 1.2rem)"
    lineHeight: 1.62
  action:
    fontSize: ".85rem"
    fontWeight: 700
  selector:
    fontSize: ".82rem"
    fontWeight: 700
  chapter-link:
    fontSize: ".9rem"
    fontWeight: 650
    lineHeight: 1.25
  closing-action:
    fontSize: "1rem"
    fontWeight: 600
rounded:
  squared: "0"
  control: "5px"
  glass-plane: "10px"
  instrument: "15px"
spacing:
  chapter-space: "clamp(4rem, 8vw, 8rem)"
  plate-frame: "clamp(.5rem, 1.3vw, 1rem)"
  control-gap: ".55rem"
  row-gap: ".5rem"
components:
  hero-consult:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "0 .8rem"
  hero-consult-hover:
    backgroundColor: "{colors.consult-hover}"
  hero-jump:
    textColor: "{colors.petrol}"
    typography: "{typography.action}"
  demo-open:
    backgroundColor: "{colors.optical-mint}"
    textColor: "{colors.petrol}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "0 .9rem"
  demo-open-hover:
    backgroundColor: "{colors.white}"
  demo-selector:
    backgroundColor: "transparent"
    textColor: "{colors.chapter-paper}"
    typography: "{typography.selector}"
    rounded: "{rounded.control}"
    padding: "0 .8rem"
  demo-selector-selected:
    backgroundColor: "{colors.optical-mint}"
    textColor: "{colors.petrol}"
  instrument-deck:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.chapter-paper}"
    rounded: "{rounded.instrument}"
  project-frame:
    backgroundColor: "{colors.optical-mint}"
    rounded: "{rounded.squared}"
    padding: "{spacing.plate-frame}"
  client-plate:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.chapter-paper}"
    rounded: "{rounded.squared}"
    padding: "clamp(1rem, 3vw, 2.75rem)"
  chapter-link:
    typography: "{typography.chapter-link}"
  process-row:
    padding: ".9rem 0"
  closing-consult:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.white}"
    typography: "{typography.closing-action}"
    rounded: "{rounded.squared}"
    padding: "0 1.5rem"
    height: "3rem"
  closing-consult-hover:
    backgroundColor: "{colors.closing-hover}"
---

# Design System: AppVibe Studio Homepage

## Overview

**Creative North Star: "Studio Instrument"**

An optical contact-sheet lightbox for showing work that runs. Near-white paper and oversized technical type lead into a dense petrol desk. Cyan-mint backlight, layered glass planes and registration marks frame project imagery without recoloring it.

Scope: Indonesian (`/`) and English (`/en/`) homepages, which share one implementation. The shared header, footer and supporting sections keep their incumbent foundations, with homepage-only chapter overrides where implemented. This is not a redesign specification for portfolio, demos, services or any other route.

**Key Characteristics:**
- Technical editorial type on daylight paper.
- Optical depth concentrated in the interactive project stage.
- Squared screenshot plates and fine rules below the fold.
- Clear separation of production client work and studio showcases.

Implementation sources: [homepage composition](<src/pages/HomePage.tsx>), [hero and desk styles](<src/styles/studio-hero.css>), [chapter styles](<src/styles/studio-chapters.css>) and [homepage direction contract](<.impeccable/surfaces/src-pages-homepage-tsx.md>). Frontmatter records implemented values; sidecar tonal ramps are preview derivatives, not shipping palette steps.

## Colors

### Primary
- **Dense petrol** (`petrol`): headline ink, dark deck, client plate and consultation fill.
- **Optical mint** (`optical-mint`): active selector, demo CTA, screenshot frame, selection highlight and closing consultation band.

### Secondary
- **Headline teal** (`headline-teal`): emphatic second phrase of the hero only, not a general display-text color.
- **Focus teal** (`focus-teal`): keyboard outline on light chapters and registration edges around project plates. Mint replaces it on dark stage controls and the dark client plate.

### Neutral
- **Daylight paper** (`hero-paper`), **mint paper** (`chapter-paper`) and **white** (`white`): distinct hero, Work/Process and Capabilities/supporting surfaces. Mint paper also serves as deck and client plate text.
- **Hero copy** and **chapter copy**: muted teal-grays for longer text on light paper. **Deck secondary** is the pale supporting copy on petrol; **chapter rule** separates rows and groups.
- **Consult hover**, **closing hover** and **selector hover** are state colors; selector hover changes the border, not the selection fill.

**The Optical Accent Rule.** Use mint for selection, stage affordances, project framing and the closing consultation band; let paper and petrol carry the reading surfaces.

## Typography

- **Display:** Onest 700 with Public Sans and sans-serif fallbacks. Locally loaded Onest is scoped to the hero title and tabular stage index; the hero stack does not replace the incumbent site font.
- **Chapter headings:** Inherit the Public Sans stack. Work leads with `headline`; Capabilities and Process tighten to `clamp(2.35rem, 4.6vw, 4.8rem)` and 14ch. Overridden supporting headings use weight 650, `clamp(2.1rem, 4vw, 3.75rem)` and line height 1.04.
- **Project hierarchy:** `title` for showcase names; client title scales to `clamp(1.8rem, 4vw, 4rem)`. Status is smaller and heavier (0.81rem, 700). Keep project identity separate from status labels.
- **Body:** Hero brief uses `clamp(.94rem, 1.18vw, 1.12rem)`, line height 1.6 and 37ch (58ch at the intro stack breakpoint). Chapter introductions use `body` with a 48ch measure. Project detail copy uses 1rem/1.6, up to 46ch.
- **Labels:** Small control text stays in the body family. Tabular numbers mark demo selectors, stage index and process steps; the stage stamp uses 0.1em tracking.

## Layout

- **Hero:** Container width is `min(100% - clamp(2rem, 8.2vw, 9rem), 82rem)`. Intro is a two-column 1.8fr/.85fr grid with the brief aligned to the bottom. At `max-width: 57rem`, it stacks; at `max-width: 38rem`, the emphasized phrase flows inline and display size becomes `clamp(1.85rem, 8.6vw, 3rem)`.
- **Desk:** Selector deck, picture stage, then project caption and launch link. The stage min-height is `clamp(15rem, 32vw, 27rem)`; the picture plane takes `min(59%, 39rem)` width. At `max-width: 38rem`, selectors fill their row, stage minimum becomes 13.25rem and the plane takes 78%. The caption and launch action wrap, not stick.
- **Chapters:** Incumbent `Container` caps at 1360px with 20/24/32/52px gutters (base/640/1024/1440px); Work, Capabilities and Process use `chapter-space` vertically. Work intro, dark client plate and Capabilities/Process splits stack at `max-width: 54rem`.
- **Contact sheet:** Twelve-column, staggered 7/5 then 5/7 screenshot plates. At `max-width: 40rem`, use one column with 1.5rem between plates and stack capability name and detail rows.

## Elevation & Depth

The stage alone uses physical depth: a mint-to-petrol radial backlight, an elliptical orbit, 1100px perspective, a tilted screen and two offset plates. Only the back plate casts the structural shadow (`0 1.4rem 2.4rem #06151382`); orbit rings are translucent light bands, not card shadows. Work plates, ruled rows and the consultation band use flat, tonal layering.

**The Stage-Only Depth Rule.** Keep transforms, perspective and cast shadow inside the desk; chapter hierarchy comes from ink, paper, spacing and rules.

## Shapes

The instrument shell clips to 15px; its internal glass planes use 10px. Compact hero and desk controls use 5px; project plates and the closing CTA use square edges. Registration marks are fine orthogonal corners outside the screenshot’s working area. Desk crops are top-aligned at 16:9; Work plates retain the source image proportion.

## Components

- **Hero actions:** Petrol/white WhatsApp consultation and an underlined in-page jump. Controls have a 44px minimum height. Consultation shifts to its hover teal; the jump underline strengthens on hover. Light hero focus inherits the global signal outline.
- **Demo desk:** Three buttons in a localized group update the project without navigating. Selection is `aria-pressed`, with mint fill and petrol text; hover uses a border. Caption is polite/atomic and names the project and attribution outside the decorative `aria-hidden` stage. A separate mint launch link opens the selected demo; its hover turns white. Desk focus uses a 2px mint outline with 3px offset.
- **Stage motion:** Mouse tilt is restricted to hover-capable pointers with no reduced-motion preference. Supported browsers add exit parallax from `min-width: 54rem` with the same motion preference. Reduced motion removes both movement and transition, retaining a fixed tilt.
- **Project plates:** A large square petrol plate identifies Digicubes × SR12 KHALIFA as production client work and distinguishes opening the simulation from reading the case study. Studio plates sit flat on mint paper under their own showcase heading. Primary links are underlined; secondary links gain the underline on hover/focus. Chapter focus uses a 2px teal outline with 4px offset (mint on the client plate). Plate image color changes on link hover/focus only under hover with no reduced-motion preference.
- **Ruled chapters:** Capabilities lists are navigable title/detail rows; Process is an ordered list with a fixed number column and clear descriptions. Industries, trust and FAQ reuse incumbent structures; homepage overrides switch headings to inherited sans and remove entrance hiding. The final band is mint with a square petrol WhatsApp CTA.

### Raster provenance

The desk and Work chapter both use the existing `thumbnail` field in the [portfolio data](<src/data/portfolio.ts>). These are checked-in AppVibe portfolio/demo assets; this document does not infer authorship, upstream imagery, capture tooling, licenses or generation method from the files.

| Use | Checked-in asset |
| --- | --- |
| Desk · Website | [Banyu Villa](<public/images/portfolio/banyu-villa.webp>) |
| Desk · Partner portal; Work · client plate | [Digicubes × SR12](<public/images/portfolio/digicubes-sr12.webp>) — simulation shown for a production client project |
| Desk · Booking | [Natura Skin Clinic](<public/images/portfolio/natura-skin-clinic.webp>) |
| Work · studio plate | [Pratama Karya Konsultan](<public/images/portfolio/company-profile.webp>) |
| Work · studio plate | [NaturaCare Clinic](<public/images/portfolio/klinik.webp>) |
| Work · studio plate | [SkillPath Studio](<public/images/portfolio/webinar-landing.webp>) |
| Work · studio plate | [GrahaNusa Properti & Karya](<public/images/portfolio/properti.webp>) |
| Trust · incumbent portrait | [Founder portrait](<public/images/about/founder.webp>) |
| Shared shell · incumbent wordmarks | [Header logo](<public/logo.webp>), [footer logo](<public/logo-dark.webp>) |

## Do's and Don'ts

- **Do** Keep the demo desk operable in both languages, with visible keyboard focus, pressed state and a separate launch link.
- **Do** Give project screenshots room to retain their own visual identity.
- **Do** Label Digicubes × SR12 KHALIFA as client work and studio showcases as demos with sample data.
- **Don't** Copy perspective, parallax or cast shadows into the editorial chapters.
- **Don't** Relabel studio showcases as production clients or carry homepage tokens into other routes by default.

---
name: "BrandRankPilot AI"
description: "Clean, high-precision Stripe/Linear-inspired SaaS analytics design system for AI brand visibility, SEO intelligence, and auditable workflow automation."
---

## Overview

BrandRankPilot AI is a multi-tenant B2B intelligence and optimization platform built for marketing teams, founders, and agencies. The interface pairs the calm, high-precision clarity of modern developer and analytics tools (Stripe, Linear) with structured data density for AI visibility tracking, competitive benchmarking, technical SEO audits, and human-approved content workflows.

The visual direction is **Crisp Technical Minimalism** in light mode: pure white elevated cards over a cool alabaster canvas, razor-sharp 1px hairline borders, restrained cobalt-indigo primary actions, and tabular monospace metrics. Every insight traces back to raw evidence, so the UI prioritizes scannable hierarchy, clear status semantics, and zero decorative clutter.

## Colors

The palette anchors on a deep cobalt-indigo primary (`#00288E` / `#1E40AF`) for primary actions, active navigation states, and key brand visibility indicators, paired with cool slate-tinted neutrals (`#FBF8FF` canvas, `#FFFFFF` cards, `#1A1B22` ink). Semantic status colors (`success`, `warning`, `error`) are reserved strictly for observation accuracy, audit severity, and approval lifecycle states.

- **Primary (`#00288E` / `#1E40AF`):** Primary CTAs, active sidebar indicator, and BrandRankPilot brand mark.
- **Secondary (`#525C87`):** Supporting analytical series, secondary pills, and muted interactive controls.
- **Tertiary (`#611E00`):** Competitor contrast series and high-emphasis editorial callouts.
- **Status (`success`, `warning`, `error`):** Verified/approved/cited states, needs-review/potential-issue states, and failed/blocked/critical-issue states.

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#00288E"
    on-primary: "#FFFFFF"
    primary-container: "#1E40AF"
    on-primary-container: "#FFFFFF"
    secondary: "#525C87"
    on-secondary: "#FFFFFF"
    secondary-container: "#C3CCFE"
    on-secondary-container: "#1A2247"
    tertiary: "#611E00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#872D00"
    on-tertiary-container: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF8FF"
    on-background: "#1A1B22"
    surface: "#FBF8FF"
    surface-dim: "#DAD9E3"
    surface-bright: "#FBF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F2FC"
    surface-container: "#EEEDF7"
    surface-container-high: "#E8E7F1"
    surface-container-highest: "#E3E1EB"
    on-surface: "#1A1B22"
    surface-variant: "#E1E1F2"
    on-surface-variant: "#444653"
    outline: "#757684"
    outline-variant: "#C4C5D5"
    inverse-surface: "#2F3037"
    inverse-on-surface: "#F1F0FA"
    inverse-primary: "#B8C4FF"
  dark:
    primary: "#B8C4FF"
    on-primary: "#002584"
    primary-container: "#1E40AF"
    on-primary-container: "#FFFFFF"
    secondary: "#BBC4F6"
    on-secondary: "#242E56"
    secondary-container: "#3B446E"
    on-secondary-container: "#E0E5FF"
    tertiary: "#FFB59A"
    on-tertiary: "#5A1B00"
    tertiary-container: "#872D00"
    on-tertiary-container: "#FFFFFF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#12131A"
    on-background: "#E3E1EB"
    surface: "#12131A"
    surface-dim: "#12131A"
    surface-bright: "#383940"
    surface-container-lowest: "#0D0E14"
    surface-container-low: "#1A1B22"
    surface-container: "#1E1F26"
    surface-container-high: "#282A31"
    surface-container-highest: "#33343C"
    on-surface: "#E3E1EB"
    surface-variant: "#444653"
    on-surface-variant: "#C4C5D5"
    outline: "#8E909F"
    outline-variant: "#444653"
    inverse-surface: "#E3E1EB"
    inverse-on-surface: "#2F3037"
    inverse-primary: "#3755C3"
```

## Typography

Typography pairs **Red Hat Text** for crisp geometric headings and KPI figures, **Instrument Sans** for highly legible UI controls, tables, and body copy, and **Spline Sans Mono** for query prompts, URLs, model identifiers, and version tags. All numeric metrics, percentages, dates, and table figures use `tabular-nums` so columns align cleanly.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a persistent left sidebar shell (`240px` fixed width on desktop, collapsible drawer on mobile) paired with a fluid main content workspace (`max-w-[1360px]` inner container) and a sticky top utility bar (`56px` height) for workspace/brand switching, observation window selection, and primary run actions. All spacing follows a strict `4px` / `8px` grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering and crisp 1px hairline outlines** (`outline-variant`), rather than heavy drop shadows. The app canvas sits on `surface` (`#FBF8FF`), sidebar and secondary panels sit on `surface-container-low` (`#F4F2FC`), and primary data cards sit on `surface-container-lowest` (`#FFFFFF`) with a 1px `outline-variant` border. Modals and dropdowns use subtle ambient elevation.

## Shapes

Corner radii are restrained and architectural—never bubbly. Interactive controls (buttons, inputs, badges) use `6px`–`8px` (`DEFAULT`), cards and data tables use `12px` (`md`), and status pills use `full`.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and immediate. Hover and active state transitions complete in `100ms` so tables, tabs, and sidebar items feel responsive without lag. Drawers and panels enter smoothly in `200ms`. Nothing loops or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, evidence-based, and transparent. Never claim guaranteed AI rankings; always pair metrics with sample sizes, denominators, and observation channels (e.g., `OpenAI API · 50 prompts`).
- **Capitalisation:** Sentence case for headings, navigation items, table headers, and buttons.
- **Button Labels:** Verb-first action labels (`Run Visibility Audit`, `Approve & Schedule`, `Generate Brief`, `Export CSV`).
- **Numbers & Dates:** Use `tabular-nums`, explicit denominators (`19/50 prompts`), and ISO-clear dates (`20 Dec 2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`

# Mida.ai Design System

This document explains the brand rebrand executed in this pass: the new color tokens, why each value was chosen (including the accessibility math), how to use them correctly, and how to extend the system safely in the future.

## Table of Contents

1. [Brand Colors](#1-brand-colors)
2. [Color Token Structure](#2-color-token-structure)
3. [The Accessibility Constraint That Shaped Every Decision](#3-the-accessibility-constraint-that-shaped-every-decision)
4. [Usage Guidelines](#4-usage-guidelines)
5. [Component Styling Rules](#5-component-styling-rules)
6. [Dark Mode](#6-dark-mode)
7. [Accessibility Considerations](#7-accessibility-considerations)
8. [What Changed (Migration Summary)](#8-what-changed-migration-summary)
9. [Future Extension Strategy](#9-future-extension-strategy)

---

## 1. Brand Colors

| Name | Hex | Role |
|---|---|---|
| **Burnt Orange** | `#FC6C26` | Primary brand color |
| **Vanilla** | `#FFF4D6` | Secondary/background accent, used strategically |

All tokens are defined once, in OKLCH, in `app/globals.css`. Nothing in this codebase should ever hardcode `#FC6C26`, `#FFF4D6`, or any derived shade directly in a component — every component consumes a CSS variable (via Tailwind utilities like `bg-primary`, `text-primary-dark`, `bg-surface-warm`) so the entire brand can be re-themed in the future by editing `app/globals.css` alone.

---

## 2. Color Token Structure

### Brand
| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--primary` | `oklch(0.70 0.192 42.6)` `#FC6C26` | `oklch(0.72 0.181 44.1)` `#ff7937` | Fills: buttons, active indicators, chart-1, glow effects |
| `--primary-foreground` | `oklch(0.18 0.02 45)` (near-black) | `oklch(0.16 0.02 45)` | Text/icons **on** primary fills |
| `--primary-hover` | `oklch(0.64 0.191 42.4)` `#e65800` | `oklch(0.78 0.15 44.1)` | Hover state for primary fills |
| `--primary-active` | `oklch(0.60 0.188 40.1)` `#d84b00` | `oklch(0.66 0.18 42)` | Pressed/active state for primary fills |
| `--primary-light` | `oklch(0.88 0.097 74.6)` `#ffd090` | `oklch(0.30 0.07 45)` | Soft tint for highlight surfaces |
| `--primary-dark` | `oklch(0.56 0.186 37.5)` `#ca3d00` | same as `--primary` | **The brand hue used as readable text/links/icons on a light surface** — see §3 |

### Backgrounds
| Token | Purpose |
|---|---|
| `--background` | Default app/page background (unchanged: a near-white warm neutral) |
| `--card` / `--popover` | White (light) / near-black (dark) — the default surface for cards, dialogs, dropdowns ("Elevated Surface") |
| `--surface-warm` | **Vanilla** (`#FFF4D6` in light mode) — the strategic warm accent surface, see §4 |

### Text
Unchanged from the existing system: `--foreground` (primary text), `--muted-foreground` (secondary/muted text). "Disabled" text uses the existing `disabled:opacity-50` convention rather than a separate color token, consistent with how the codebase already handles disabled states everywhere.

### Borders
Unchanged from the existing system: `--border` (default), used at reduced opacity (`border-border/50`, `border-border/70`) throughout for lighter/stronger variants rather than separate tokens — this was already the codebase's convention and is preserved rather than duplicated.

### Feedback
| Token | Light | Dark | Hex (light) |
|---|---|---|---|
| `--success` | `oklch(0.51 0.105 165.6)` | `oklch(0.68 0.13 165.6)` | `#047857` |
| `--warning` | `oklch(0.56 0.146 49)` | `oklch(0.70 0.15 49)` | `#b45309` |
| `--info` | `oklch(0.55 0.215 262.9)` | `oklch(0.68 0.17 262.9)` | `#2563eb` |
| `--destructive` | *(pre-existing, unchanged)* | | |

Each has a matching `-foreground` token for solid-fill contexts. All three were chosen to sit at a comfortable distance from the brand hue (42.6°) and from `--destructive` (27.3°) so status colors never get confused with brand or error states, and all clear 4.5:1 contrast against white.

### Interactive states
`--ring` (focus ring), `--primary-hover`/`--primary-active` (see above). Hover/focus/active/selected states across non-primary components continue to use the pre-existing `--muted`/`--accent` tokens, which needed no change.

---

## 3. The Accessibility Constraint That Shaped Every Decision

This is the single most important thing to understand about this rebrand.

**`#FC6C26` fails WCAG AA as a text or white-fill color.** White text on `#FC6C26` measures **2.87:1** — below even the 3:1 minimum for large text/UI components, let alone the 4.5:1 required for normal text. This is a real, well-documented property of bright, light, saturated oranges (the same reason brands like Mailchimp use black text on their bright yellow, not white).

Two consequences, both implemented:

1. **`--primary-foreground` is dark, not white.** Buttons, badges, and the sidebar logo mark all use dark near-black text/icons on `#FC6C26` fills — **7.3:1 contrast**, comfortably AAA. This was verified with real WCAG contrast-ratio math (sRGB relative luminance), not eyeballed.
2. **`--primary-dark` exists specifically for brand-colored *text*.** Everywhere the brand hue needs to appear as a link, an eyebrow label, an active nav icon, or a status icon (i.e., as literal readable content rather than a button fill), the codebase uses `--primary-dark` (`#ca3d00`, **5.03:1 on white**) instead of raw `--primary`. In dark mode, `--primary-dark` is defined identically to `--primary` — dark-mode's lighter primary (`L=0.72`) already has excellent contrast against the near-black background (6.9:1+), so no separate text variant is needed there.

**Practical rule:** if you're setting a `background-color` to the brand orange, pair it with `--primary-foreground` (dark text). If you're setting a `color` (text/icon/link) to the brand orange, use `--primary-dark`, not `--primary`.

---

## 4. Usage Guidelines

### Burnt Orange (`--primary` / `--primary-dark`)
- **Do:** primary CTA buttons, active states (sidebar indicator, active nav icon, active tab), links, eyebrow labels, focus rings, chart accent (`--chart-1`), the `glow-ring` and `text-gradient` decorative utilities.
- **Don't:** don't use it as a large background fill for whole sections or pages — it's a brand *accent*, not a surface color.

### Vanilla (`--surface-warm`)
Used **strategically**, never as the default app background. Applied in exactly four places in this pass, per the brief's explicit guidance ("do not flood the interface"):
1. **Auth layout** — the decorative right-hand panel background (`app/(auth)/layout.tsx`)
2. **Empty states** — `components/common/empty-state.tsx`
3. **Marketing hero** — `features/marketing/components/hero.tsx`
4. **Public gallery header** — `features/galleries/components/public-gallery-view.tsx`

**Left unchanged, by design:** the in-app dashboard background (`--background`, still the existing subtle near-white), and every `Card`/`SectionCard`/`StatCard` (still `--card`, pure white) — per the brief: "Most cards should still remain white for readability."

### Feedback colors
Use the `Badge` component's new `success`/`warning`/`info` variants (in addition to the pre-existing `destructive`) rather than raw Tailwind palette classes (`emerald-500`, `amber-600`, etc.) — see §5.

---

## 5. Component Styling Rules

### Buttons (`components/ui/button.tsx`)
- `default` variant: `bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active` — real derived-shade tokens, not opacity tricks.
- `link` variant: `text-primary-dark` (was `text-primary` — fixed for AA).
- `outline`/`secondary`/`ghost`/`destructive` variants were already token-driven and needed no changes; they inherited the new brand automatically once the underlying tokens changed.

### Badges (`components/ui/badge.tsx`)
- `default` variant: `bg-primary text-primary-foreground hover:bg-primary-hover`.
- `link` variant: `text-primary-dark`.
- **New variants added:** `success`, `warning`, `info` — mirroring the existing `destructive` variant's exact pattern (`bg-X/10 text-X ... dark:bg-X/20`). Use these instead of hand-rolling `bg-emerald-500/15 text-emerald-600 dark:text-emerald-400`-style one-offs.

### Status colors across the app
Every hand-rolled `STATUS_STYLE`/`STATUS_CLASS` map that used raw Tailwind palette colors (`emerald`, `amber`, `blue`, `red`) for status badges was migrated to the semantic tokens: `success`, `warning`, `info`, `destructive`. This touched: AI Activity, Exports, Billing invoices, Project status, Gallery status, Culling AI-score badges and pick/reject flags, Import duplicate warnings, Editor AI-tool completion, and the Dashboard trend indicator.

**Two places were deliberately left as literal Tailwind colors, not tokenized:**
- The three macOS-style "traffic light" dots in the marketing Hero's mock browser chrome (`features/marketing/components/hero.tsx`) — these represent generic OS window controls (red/yellow/green), not app status, and should stay recognizable as that convention.
- The "favorite" heart icon color in the public gallery grid (`features/galleries/components/public-gallery-grid.tsx`) — a universal red "liked" affordance, not a brand or status signal.

### Sidebar (`components/layout/sidebar.tsx`)
- Background remains white/near-white (`--sidebar`, already correct pre-rebrand).
- Active nav items now show a **visible 2px Burnt Orange indicator bar** flush to the left edge of the item (previously only a tinted background) — a concrete, literal "Burnt Orange active indicator," matching Linear/Vercel-style sidebar conventions.
- Active nav icons use `text-primary-dark` for crisp, accessible-contrast iconography.
- `--sidebar-accent` (hover/active background tint) and `--sidebar-primary` were retuned to the new brand hue.

### Charts (`components/ui/chart.tsx`, Recharts usage)
`--chart-1` now equals the brand primary in both themes, so any chart using the first categorical color (Dashboard's activity chart, the AI Activity feed's accent) picks up Burnt Orange automatically. `--chart-2` through `--chart-5` are untouched — categorical charts need genuinely distinct hues, and blue/purple/green/yellow remain appropriately distinguishable from the brand orange.

### Everything else (Inputs, Select, Dialog, Drawer, Table, Tabs, Dropdown, Tooltip, Popover, Accordion, Progress, etc.)
These components were **not edited** — they already consumed `--border`, `--ring`, `--muted`, `--accent`, `--popover`, etc., none of which changed value in a way that required a code change. Because this codebase already followed a proper centralized-token architecture (Tailwind v4's CSS-native `@theme inline`), updating the token *values* was sufficient to rebrand the entire component library without touching most of the ~34 files in `components/ui/`. This is precisely the payoff a token system is supposed to deliver.

### Surface shadows (`.surface-card` utility, `app/globals.css`)
Softened from a heavy `rgba(0,0,0,0.45)` drop shadow to a lighter `rgba(0,0,0,0.18)`, and the border opacity was reduced (`border-border/70` → `border-border/50`) — a small, low-risk step toward the "soft shadows, fewer heavy borders" premium-fintech direction, applied once at the shared utility level so it cascades to every `SectionCard`/`StatCard`/card-based surface in the app.

---

## 6. Dark Mode

Every new token has a `.dark` counterpart in `app/globals.css`. Design decisions specific to dark mode:

- **Primary stays the same hue, lightened slightly** (`L 0.70 → 0.72`) for a bit of "glow" against the near-black background — consistent with how the pre-existing dark-mode primary was already handled before this rebrand.
- **Dark text on primary fills, in *both* themes.** This may look unconventional at first (dark-mode UIs usually put light text on accent buttons), but it's the mathematically correct choice here: `#FC6C26` is light enough (`L≈0.70–0.72`) that dark text gives 7–8:1 contrast in both themes, while white text would fail in both. Consistency between themes is also a usability win — the button doesn't flip its text color when the user toggles dark mode.
- **Feedback colors (`success`/`warning`/`info`) are lightened, not just inverted**, for readability against the dark background, with `-foreground` pairs flipped to dark text (since the lightened dark-mode feedback colors are themselves light enough that dark text — not white — gives the correct contrast).
- **`--surface-warm` in dark mode is not literal cream** (that would be jarring on a dark UI) — it's a low-luminance, warm-tinted dark surface (`oklch(0.24 0.035 55)`), just distinguishable enough from `--card` to read as "the warm accent surface" without being harsh, per the brief's explicit "no harsh colors" instruction for dark mode.
- The photo Editor (`app/(editor)/editor/[assetId]/layout.tsx`) is **hardcoded to dark mode regardless of the user's theme preference** — this is a pre-existing, intentional design choice (an image-editing canvas is conventionally dark), unrelated to and unaffected by this rebrand.

---

## 7. Accessibility Considerations

- **All brand-as-text usages were found and fixed globally.** Every `text-primary` in the codebase (27 files, ~30 instances — links, eyebrow labels, status icons, active-state icons, logo marks) was migrated to `text-primary-dark`. This was verified with a precise regex (`text-primary(?![-\w])`) to avoid touching `text-primary-foreground` or the newly-added variant tokens, and confirmed with a follow-up grep showing zero remaining raw `text-primary` usages.
- **Feedback colors were chosen against real contrast math**, not guessed: `success` (5.48:1), `warning` (5.02:1), `info` (5.17:1) all clear AA for normal text on white.
- **Verification method:** color conversions (hex → OKLCH → hex) and WCAG relative-luminance contrast ratios were computed with the standard sRGB/OKLab formulas (Björn Ottosson's reference implementation), not approximated — see the derivation notes inline in `app/globals.css`'s comments.
- **Build-verified, not just typechecked:** `npm run build` was run after all changes and completed successfully across all 26 routes, and the compiled CSS was directly inspected to confirm `--primary` resolved to `#fc6c26` exactly and `--surface-warm` to `#fff5d8` (effectively identical to `#FFF4D6`, off by a sub-perceptible rounding step in the sRGB fallback chain).
- **Nothing here was sacrificed for aesthetics** — every color decision in §3 exists *because* of an accessibility requirement, not despite one.

---

## 8. What Changed (Migration Summary)

| Area | Files touched |
|---|---|
| Token definitions | `app/globals.css` |
| Button/Badge primitives | `components/ui/button.tsx`, `components/ui/badge.tsx` |
| Sidebar active indicator | `components/layout/sidebar.tsx` |
| Vanilla surface accents | `app/(auth)/layout.tsx`, `components/common/empty-state.tsx`, `features/marketing/components/hero.tsx`, `features/galleries/components/public-gallery-view.tsx` |
| `text-primary` → `text-primary-dark` (AA fix) | 27 files across `app/`, `features/`, `components/` |
| Hardcoded status colors → semantic tokens | `app/(app)/ai-activity/page.tsx`, `app/(app)/exports/page.tsx`, `app/(app)/billing/page.tsx`, `features/projects/components/project-card.tsx`, `features/galleries/components/gallery-card.tsx`, `features/culling/components/culling-cell.tsx`, `features/culling/components/inspector-dialog.tsx`, `features/dashboard/components/ai-activity-feed.tsx`, `features/import/components/import-file-row.tsx`, `features/editor/components/ai-tool-dock.tsx`, `components/common/stat-card.tsx` |

**Not changed, intentionally:** every other `components/ui/*` primitive (already token-driven), all page layouts/spacing/structure, all business logic, all routing. This was a color-system rebrand, not a structural redesign — per the brief's explicit "do not introduce breaking changes" and "preserve all existing functionality" constraints.

---

## 9. Future Extension Strategy

The system is designed so that a future rebrand (or a white-label variant) requires editing **only** `app/globals.css`:

1. **To change the brand hue entirely:** recompute `--primary` and re-derive `--primary-hover`/`--primary-active`/`--primary-light`/`--primary-dark` by shifting OKLCH lightness at the same hue/chroma (the exact method used here — see the `dL` shade-generation approach documented in this file's derivation). Always re-verify `--primary-foreground`'s contrast against the new `--primary` — do not assume white text is safe; check it.
2. **To add a new semantic color category** (e.g., a "premium"/"beta" accent): follow the existing pattern exactly — add the `--color-X`/`--color-X-foreground` mappings to the `@theme inline` block, define `--X`/`--X-foreground` in both `:root` and `.dark`, then (if it needs a badge) add a variant to `badgeVariants` mirroring the `destructive`/`success`/`warning`/`info` shape.
3. **Do not add component-level color overrides.** If a component needs a new color, it belongs in `app/globals.css` as a token, not as a Tailwind arbitrary-value class (`bg-[#...]`) or inline style in a component file. The one exception already in the codebase — the Editor's `bg-[#0a0a0a]` canvas background — is a deliberate, scoped exception for the always-dark photo-editing surface, not a pattern to replicate elsewhere.
4. **Re-run the accessibility check whenever a token value changes.** The contrast math in §3 is specific to `#FC6C26`'s particular lightness; a different brand color might not have the same "primary is too light for white text" problem, or might have a different one. Don't assume the dark-text-on-primary pattern is a universal rule — it's a consequence of *this* brand color's OKLCH lightness, verified by calculation, not a stylistic default.

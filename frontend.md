# Frontend Documentation

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Folder Structure](#3-folder-structure)
4. [Routing](#4-routing)
5. [Layouts](#5-layouts)
6. [Pages](#6-pages)
7. [Components](#7-components)
8. [Features](#8-features)
9. [State Management](#9-state-management)
10. [Forms](#10-forms)
11. [API Layer](#11-api-layer)
12. [Hooks](#12-hooks)
13. [Providers](#13-providers)
14. [Design System](#14-design-system)
15. [AI Features](#15-ai-features)
16. [Assets](#16-assets)
17. [Mock Data](#17-mock-data)
18. [Authentication](#18-authentication)
19. [Billing](#19-billing)
20. [Analytics](#20-analytics)
21. [Accessibility Audit](#21-accessibility-audit)
22. [Performance Audit](#22-performance-audit)
23. [Known Issues](#23-known-issues)
24. [Future Improvements](#24-future-improvements)

---

## 1. Project Overview

**Mida.ai** ("AI Photography Studio") is a Next.js web application for professional photographers and photo studios. It positions itself as an "AI photography operating system" that takes a shoot from import through AI-assisted culling, retouching, batch editing, and client delivery.

**Purpose.** Reduce the manual labor of post-production for high-volume photography (weddings, portraits, fashion, events, content) by automating: duplicate/blur detection, frame scoring, style-consistent preset application, portrait retouching, and client gallery delivery.

**Target users.** Working photographers and small-to-mid studios (the in-app copy references a single studio, "Amber & Ash Studio," with a small team of photographers/editors and owner/editor/viewer roles).

**High-level architecture.**
- **Next.js 16 App Router** with route groups separating four experiences: marketing site, authentication, the main authenticated app shell, and a full-screen photo editor.
- **Feature-based module structure** (`features/*`) — each product area (culling, editor, galleries, presets, etc.) owns its components, hooks, and services, separate from generic UI primitives (`components/ui`) and shared building blocks (`components/common`).
- **Entirely mock-data-driven.** There is no live backend today. Every "API call" is a function in `lib/mock/*` or a feature `*-service.ts` file wrapped in an artificial network delay (`mockDelay`/`mockDelayInRange`). An Axios client (`lib/api/client.ts`) exists as a forward-compatible seam for a future real backend but is not called anywhere yet.
- **React Query** owns all server-shaped state (fetching, caching, mutations); **Zustand** owns three pieces of client/UI state (shell chrome, the culling workspace, the photo editor).

**Design philosophy.** A warm, neutral, "editorial" visual language built on shadcn/ui conventions layered over Base UI (`@base-ui/react`) primitives, OKLCH color tokens, soft glass/blur surfaces on marketing pages, and a dedicated dark canvas for the photo editor (similar to Lightroom/Photoshop). Typography pairs Inter (body) with Space Grotesk (headings) and Geist Mono (numeric/mono data).

---

## 2. Technology Stack

Versions as pinned in `package.json`.

### Framework & Language
| Package | Version |
|---|---|
| next | 16.2.10 |
| react / react-dom | 19.2.4 |
| typescript | ^5 |

### UI & Styling
| Package | Version | Purpose |
|---|---|---|
| @base-ui/react | ^1.6.0 | Unstyled accessible primitives (Button, Dialog, Menu, Select, Tooltip, Popover, Checkbox, Toggle, Tabs, etc.) |
| shadcn | ^4.13.0 | CLI/registry used to scaffold `components/ui/*` wrappers over Base UI |
| tailwindcss | ^4 | Utility CSS, configured entirely in CSS (`app/globals.css`'s `@theme inline` block) — there is no `tailwind.config.ts` |
| @tailwindcss/postcss | ^4 | Tailwind v4 PostCSS plugin |
| tw-animate-css | ^1.4.0 | Animation utility classes used by Base UI popup transitions |
| class-variance-authority | ^0.7.1 | Variant styling for `Button`, `Badge`, `Toggle`, etc. |
| clsx / tailwind-merge | ^2.1.1 / ^3.6.0 | Combined into the `cn()` helper (`lib/utils.ts`) |
| lucide-react | ^1.23.0 | Icon set used throughout the app |
| framer-motion | ^12.42.2 | Marketing page entrance/scroll animations |
| next-themes | ^0.4.6 | Light/dark theme switching via a `.dark` class |

### Data & Forms
| Package | Version | Purpose |
|---|---|---|
| @tanstack/react-query | ^5.101.0 | Server-state fetching/caching/mutations |
| @tanstack/react-query-devtools | ^5.101.2 | Dev-only React Query inspector |
| @tanstack/react-table | ^8.21.3 | Exports queue table |
| @tanstack/react-virtual | ^3.14.5 | Virtualized culling grid |
| zustand | ^5.0.14 | Client-side stores (shell, culling, editor) |
| react-hook-form | ^7.81.0 | Form state for auth, profile, settings, help forms |
| @hookform/resolvers | ^5.4.0 | Connects Zod schemas to React Hook Form |
| zod | ^4.4.3 | Schema validation (auth, profile, settings forms) |
| axios | ^1.18.1 | HTTP client, wired up (`lib/api/client.ts`) but currently unused |
| exifr | ^7.1.3 | Client-side EXIF parsing for real imported files |

### Feature-Specific Libraries
| Package | Version | Used by |
|---|---|---|
| recharts | ^3.8.0 | Dashboard/Analytics/Editor charts, wrapped by `components/ui/chart.tsx` |
| sonner | ^2.0.7 | Toast notifications (`components/ui/sonner.tsx`) |
| cmdk | ^1.1.1 | Command palette (⌘K) |
| react-hotkeys-hook | ^5.3.3 | Keyboard shortcuts in Culling and Editor |
| react-dropzone | ^15.0.0 | Import page drag-and-drop |
| react-photo-view | ^1.2.7 | Public gallery lightbox |
| react-resizable-panels | ^4.12.1 | Present as a dependency; **no usage found** in the codebase |
| react-grid-layout | ^2.2.3 | Present as a dependency; **no usage found** in the codebase |
| react-day-picker | ^10.0.1 | Backs `components/ui/calendar.tsx`; **no page currently renders a calendar** |
| react-use | ^17.6.1 | Present as a dependency; **no usage found** in the codebase |
| date-fns | ^4.4.0 | Present as a dependency; **dayjs is what's actually used** (`lib/format.ts`) |
| dayjs | ^1.11.21 | Actual date formatting/relative-time engine (`lib/format.ts`) |
| uuid | ^14.0.1 | ID generation in the import queue |

### Desktop (present, not wired up)
| Package | Version |
|---|---|
| electron | ^43.1.0 |
| electron-builder | ^26.15.3 |
| electron-is-dev | ^3.0.1 |

No Electron main process file, `main` entry, preload script, or `electron-builder` config exists anywhere in the repo (verified: no `*electron*` files outside `node_modules`). These three packages are installed but the project is a pure Next.js web app today — see [Known Issues](#23-known-issues).

### Tooling
| Package | Version | Notes |
|---|---|---|
| eslint / eslint-config-next | ^9 / 16.2.10 | Flat config in `eslint.config.mjs`, extends `core-web-vitals` + `typescript` |
| prettier / prettier-plugin-tailwindcss | ^3.9.4 / ^0.8.0 | Formatting, with Tailwind class sorting |
| husky | ^9.1.7 | Installed, but **no `.husky/` directory exists** — hooks are not actually configured |
| lint-staged | ^16.4.0 | Installed, but **no `lint-staged` config block exists** in `package.json` |

There is no test runner (Jest/Vitest/Playwright) configured, and no `*.test.*`/`*.spec.*` files exist anywhere in the project.

---

## 3. Folder Structure

```
frontend/
├── app/                          # Next.js App Router routes
│   ├── (marketing)/              # Public marketing site (nav + footer layout)
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Landing page
│   │   └── pricing/page.tsx
│   ├── (auth)/                   # Sign in / sign up (split-screen layout)
│   │   ├── layout.tsx
│   │   ├── sign-in/page.tsx
│   │   └── sign-up/page.tsx
│   ├── (app)/                    # Authenticated app (sidebar + topbar shell)
│   │   ├── layout.tsx
│   │   ├── dashboard/, projects/, import/, culling/, presets/,
│   │   │   luts/, actions/, batch/, exports/, galleries/, galleries/[id]/,
│   │   │   team/, analytics/, ai-activity/, admin/, notifications/,
│   │   │   billing/, settings/, profile/, help/  (one page.tsx each)
│   ├── (editor)/editor/[assetId]/ # Full-screen dark photo editor
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── gallery/[token]/page.tsx  # Public, unauthenticated client gallery view
│   ├── layout.tsx                # Root HTML shell, fonts, Providers
│   └── globals.css               # Design tokens, Tailwind v4 theme, custom utility classes
├── components/
│   ├── ui/                       # shadcn/ui + Base UI wrapper primitives (34 files)
│   ├── common/                   # Cross-feature building blocks (PageHeader, StatCard, etc.)
│   ├── layout/                   # App shell chrome (Sidebar, Topbar, CommandPalette, AppShell)
│   └── providers/                # Providers.tsx — app-wide context providers
├── features/                     # Feature (domain) modules
│   ├── marketing/, auth/, dashboard/, projects/, import/, culling/,
│   │   editor/, presets/, luts/, batch/, exports/, galleries/,
│   │   analytics/, shell/
│   └── each contains some subset of: components/, hooks/, services/, *-store.ts, types.ts
├── lib/
│   ├── api/client.ts              # Axios instance for a future real backend (unused)
│   ├── services/catalog-service.ts # Shared project/image fetchers used by several features
│   ├── mock/                      # All mock/seed data generators (the de-facto "backend")
│   ├── types.ts                   # Shared domain types (Project, PhotoAsset, Gallery, etc.)
│   ├── format.ts                  # Number/date/currency/duration formatting helpers
│   ├── filter-css.ts               # Converts edit adjustments into a CSS `filter` string
│   └── utils.ts                   # `cn()` class-merging helper
├── public/                       # Only default Next.js boilerplate SVGs (unused)
├── next.config.ts                # Remote image patterns (picsum.photos, i.pravatar.cc)
├── eslint.config.mjs
└── package.json
```

There is no `src/`, `layouts/` (layouts live inside `app/*/layout.tsx` and `components/layout/`), `hooks/` at the root (hooks live per-feature under `features/*/hooks/`), `constants/` at the root (constants live per-feature, e.g. `features/editor/constants.ts`, `lib/mock/constants.ts`), `store/` at the root (stores live per-feature as `*-store.ts`), or `assets/` (images are all remote URLs; there is no local asset pipeline beyond `public/`).

---

## 4. Routing

All routes are App Router file-based routes. "Auth required" reflects what the code does today, not necessarily what's intended — see [Known Issues](#23-known-issues) regarding the complete absence of route protection.

| Route | Page | Layout | Auth enforced? | Primary data source | Status |
|---|---|---|---|---|---|
| `/` | Landing page | Marketing | No | Static content | Complete |
| `/pricing` | Pricing | Marketing | No | `PLANS` mock | Complete |
| `/sign-in` | Sign in | Auth | No | Mocked (`mockDelay`) | Complete (mock only) |
| `/sign-up` | Sign up | Auth | No | Mocked (`mockDelay`) | Complete (mock only) |
| `/dashboard` | Dashboard overview | App Shell | **Not enforced** | `fetchDashboardOverview` (React Query) | Complete |
| `/projects` | All projects, filter/search | App Shell | Not enforced | `fetchAllProjects` | Complete |
| `/import` | Drag-and-drop import queue | App Shell | Not enforced | Client-only pipeline simulation | Complete |
| `/culling?project=` | AI culling grid + inspector | App Shell | Not enforced | `useCullableProjects`/`useProjectImages` | Complete |
| `/presets` | Preset library | App Shell | Not enforced | `usePresets` | Complete |
| `/luts` | LUT library | App Shell | Not enforced | `useLuts` | Complete |
| `/actions` | Photoshop Actions library | App Shell | Not enforced | `getPhotoshopActions()` (sync mock) | Complete |
| `/batch` | Batch editing runner | App Shell | Not enforced | `fetchCullableProjects`, `runBatchJob` | Complete |
| `/exports` | Export queue (table) | App Shell | Not enforced | `getExportJobs()` + local polling interval | Complete |
| `/galleries` | Client gallery list | App Shell | Not enforced | `useGalleries` | Complete |
| `/galleries/[id]` | Gallery detail (studio view) | App Shell | Not enforced | `useGalleryDetail` | Complete |
| `/team` | Team/roles management | App Shell | Not enforced | `getTeamMembers()` + local state | Complete (no persistence) |
| `/analytics` | Studio performance charts | App Shell | Not enforced | `getTurnaroundTrend`, `getProjects` | Complete |
| `/ai-activity` | AI job log with filters | App Shell | Not enforced | `getAiActivity()` | Complete |
| `/admin` | Security policies, audit log, roles | App Shell | Not enforced | `getTeamMembers`, `getAiActivity`, `getNotifications` | Complete (no real RBAC) |
| `/notifications` | Notification inbox | App Shell | Not enforced | `getNotifications()` + local state | Complete (no persistence) |
| `/billing` | Plan & invoices | App Shell | Not enforced | `getInvoices`, `PLANS` | Complete (no real payments) |
| `/settings` | Studio settings, theme, danger zone | App Shell | Not enforced | Local state + `useTheme` | Complete (delete workspace is a stub) |
| `/profile` | User profile form | App Shell | Not enforced | `getCurrentUser()` | Complete (no persistence) |
| `/help` | FAQ + contact form | App Shell | Not enforced | Static `FAQS` array | Complete |
| `/editor/[assetId]` | Full-screen photo editor | Editor (forced dark) | Not enforced | `useEditorProject`/`useEditorImages` | Complete |
| `/gallery/[token]` | Public client gallery (no login) | None (self-contained) | Intentionally public | `usePublicGallery` | Complete |

---

## 5. Layouts

### Root Layout (`app/layout.tsx`)
Loads three Google fonts (Inter, Space Grotesk, Geist Mono) as CSS variables, sets `<html suppressHydrationWarning>` (required for `next-themes`), and wraps all children in `<Providers>`.

### Marketing Layout (`app/(marketing)/layout.tsx`)
`MarketingNav` (sticky header) + `<main>` + `MarketingFooter`. `MarketingNav` includes a desktop link row, sign-in/sign-up CTAs styled as buttons via `buttonVariants()` (not the `Button` component — see the button-semantics note in [Known Issues](#23-known-issues) history), and a mobile hamburger menu with local `open` state (no focus trap or `Escape`-to-close).

### Auth Layout (`app/(auth)/layout.tsx`)
Two-column split: left column is the form slot (logo, `children`, footer copyright); right column (`lg:` and up only) shows a photo grid (`PhotoThumb` × 6) over a `mesh-bg` gradient and a testimonial card. Single layout shared by both sign-in and sign-up.

### App Shell Layout (`app/(app)/layout.tsx` → `AppShell`)
`Sidebar` (fixed width, collapsible, driven by `useShellStore`) + a right column containing `Topbar` and a `<main>` content slot, plus a globally-mounted `CommandPalette` (⌘K/Ctrl+K). This is the layout for all 19 authenticated-app pages.

- **Sidebar** (`components/layout/sidebar.tsx`): renders `NAV_SECTIONS` (Workspace/Create/Deliver/Studio) and `UTILITY_NAV` from `features/shell/nav-config.ts`; collapses to icon-only with `Tooltip` wrapping each link; highlights the active route via `usePathname()`.
- **Topbar** (`components/layout/topbar.tsx`): mobile nav `Sheet` trigger, global search bar (opens the command palette), theme toggle button, notifications `DropdownMenu` (bell icon + unread badge), user `DropdownMenu` (avatar → profile/settings/log out).
- **CommandPalette** (`components/layout/command-palette.tsx`): `cmdk`-based dialog, listens for ⌘K/Ctrl+K globally, lists every nav item grouped by section, navigates via `router.push`.

### Editor Layout (`app/(editor)/editor/[assetId]/layout.tsx`)
A single `<div className="dark ...">` — **hard-codes dark mode** regardless of the user's theme preference elsewhere in the app. This is an intentional design choice (an image-editing canvas is conventionally dark), not a bug.

---

## 6. Pages

For brevity, each entry lists what's distinctive; shared conventions (all pages use `PageHeader`, most list/detail pages use `GridSkeleton`/`ErrorState`/`EmptyState` for loading/error/empty states) are not repeated per page.

### Dashboard (`app/(app)/dashboard/page.tsx`)
- **Purpose:** studio-wide overview landing page.
- **Hooks:** `useDashboardOverview()` (React Query).
- **Components:** `StatCard` ×4, `ActivityChart` (area chart), `AiActivityFeed`, `ProjectCard` grid, several `Link`-as-button CTAs.
- **State:** none local; fully server-state driven.
- **Missing/UX:** no way to dismiss/act on the "AI activity" feed items from the dashboard itself; "Recent projects" is capped at 4 with no "view more" beyond the `/projects` link.

### Projects (`app/(app)/projects/page.tsx`)
- **Purpose:** browse/filter/search every project regardless of status.
- **Hooks:** `useQuery(["catalog","all-projects"])`.
- **State:** local `status` filter + `query` search string, combined via `useMemo`.
- **Components:** `ToggleGroup` status filter, `InputGroup` search field, `ProjectCard` grid.
- **Missing:** no pagination (fine at current mock data volume of 14 projects); no sort control.

### Import (`app/(app)/import/page.tsx`)
- **Purpose:** drag-and-drop or "load a sample shoot" import simulation with a per-file pipeline (reading EXIF → uploading → analyzing → done).
- **Hooks:** `useImportQueue()` — the most complex custom hook in the app; handles real file EXIF parsing (`exifr`, dynamically imported) for user-dropped files, and a canned pipeline for the "sample shoot" path.
- **Components:** `DropzoneArea` (react-dropzone, `noClick: true`), `ImportFileRow` per file, `ImportSummary` (stats + "Start AI culling" CTA that deep-links to `/culling?project=proj-9`).
- **Missing:** uploaded files are never actually sent anywhere; duplicate detection is a same-byte-size heuristic only.

### AI Culling (`app/(app)/culling/page.tsx`)
- **Purpose:** the core review workflow — score, flag (pick/reject/unflag), and inspect frames from a shoot.
- **Hooks:** `useCullableProjects`, `useProjectImages`, `useCullingStore` (Zustand — active image, inspector open state, per-image flag overrides, active filter).
- **Keyboard shortcuts:** `p`/`x`/`u` (pick/reject/unflag active image), `←`/`→` (navigate), `Enter` (open inspector) via `react-hotkeys-hook`.
- **Components:** `CullingToolbar` (project select, bulk actions, filter `ToggleGroup` with live counts), `CullingGrid` (virtualized via `@tanstack/react-virtual`, responsive column count via a resize listener), `CullingCell` (keyboard-accessible `role="button"` card — Space and Enter both wired), `InspectorDialog` (full-size compare view with prev/next, pick/reject/unflag, "Open in editor" link).
- **Wrapped in `<Suspense>`** because it reads `useSearchParams()`.
- **Missing:** flags are stored only in the Zustand `overrides` map (keyed by image id) and are lost on full page reload; there's no server persistence of cull decisions.

### Presets (`app/(app)/presets/page.tsx`)
- **Purpose:** browse a preset (color grade) library and apply one to a project, or generate a new one from a project's existing edits.
- **Hooks:** `usePresets()`, dialogs use `useQuery`/`useGeneratePreset` directly.
- **Components:** `PresetCard` (native `<button>`), `PresetDetailDialog` (shows all adjustment values + apply-to-project flow), `GeneratePresetDialog` (simulated "AI analysis" with a randomized image count and 1.8–3.2s delay).
- **Missing:** "generated" presets are stored in a module-level array (`presets-service.ts`) that resets on a full reload/server restart, not true persistence.

### LUTs (`app/(app)/luts/page.tsx`)
- **Purpose:** `.cube` LUT library, same "apply to project" pattern as Presets.
- **Hooks:** `useLuts()`.
- **Missing:** "Upload LUT" button only shows a toast — no real upload flow exists.

### Photoshop Actions (`app/(app)/actions/page.tsx`)
- **Purpose:** library of `.atn` actions that can be "run" on a project.
- **Data:** `getPhotoshopActions()` — synchronous mock, not React Query (inconsistent with the rest of the app, which otherwise wraps mock reads in `useQuery`).
- **Components:** `ApplyStyleDialog` (shared with the LUTs "apply" flow's underlying dialog shape).

### Batch Editing (`app/(app)/batch/page.tsx`)
- **Purpose:** configure a project + preset + a subset of AI retouching actions and run them all at once.
- **Hooks:** `useQuery` for projects, `useMutation` (`runBatchJob`).
- **State:** local `projectId`, `presetId`, `selectedActions[]`.
- **Missing:** the selected preset (`presetId`) is never actually passed into `runBatchJob` — only `projectId` and the action count are used, so choosing a preset has no visible effect on the mocked result.

### Exports (`app/(app)/exports/page.tsx`)
- **Purpose:** export queue with sortable table, live-updating progress (simulated via a `setInterval` incrementing "processing" jobs), and a "New export" dialog.
- **Libraries:** `@tanstack/react-table` (sorting only — no filtering/pagination), `Progress` bar for in-flight jobs.
- **Note:** flagged by ESLint's React Compiler check — `useReactTable()` returns functions the compiler can't safely memoize (pre-existing, non-blocking warning).

### Client Galleries — list (`app/(app)/galleries/page.tsx`) & detail (`app/(app)/galleries/[id]/page.tsx`)
- **Purpose:** create and manage client-facing delivery galleries.
- **Hooks:** `useGalleries`, `useGalleryDetail`, `useCreateGallery` (invalidates the `["galleries"]` query on success).
- **Components:** `GalleryCard`, `CreateGalleryDialog`, `GalleryDetail` (copy client link, toggle download permission, favorited-image badges).

### Public Gallery (`app/gallery/[token]/page.tsx` → `PublicGalleryView`)
- **Purpose:** the client-facing, unauthenticated gallery experience.
- **Hooks:** `usePublicGallery(token)`, `useToggleFavorite(token)`.
- **Components:** `PublicGalleryGrid` (masonry via CSS columns, `react-photo-view` lightbox, heart-to-favorite button that mutates via React Query).
- **Behavior:** records a "view" exactly once per mount via a `useRef` guard (`markGalleryViewed`), which is what powers the `viewCount` shown to the studio.

### Team (`app/(app)/team/page.tsx`)
- **Purpose:** manage workspace members, roles, and invites.
- **State:** fully local (`useState<TeamMember[]>`) — invites, role changes, and removals are **not** persisted back to `lib/mock/team.ts`; a reload reverts everything.
- **Components:** `DropdownMenu` per-member role changer (disabled for the "owner" row), invite `Dialog` with email + role `Select`.

### Analytics (`app/(app)/analytics/page.tsx`)
- **Purpose:** studio performance overview.
- **Components:** 4 `StatCard`s (some values are hard-coded percentages, e.g. "95%" client satisfaction, not derived from any data source), `AreaTrendChart` (turnaround trend), `ProjectTypeChart` (bar chart by shoot type, colored via the 5 chart CSS variables).

### AI Activity (`app/(app)/ai-activity/page.tsx`)
- **Purpose:** a filterable log of every AI job run across the studio.
- **State:** local `filter` (`all`/`completed`/`processing`/`failed`) via `ToggleGroup`.

### Admin (`app/(app)/admin/page.tsx`)
- **Purpose:** security policy toggles, role table, audit log.
- **Note:** all three `Switch` toggles are decorative (`onCheckedChange` just fires a toast; one is `disabled` and permanently on). No real policy enforcement exists anywhere in the app.

### Notifications (`app/(app)/notifications/page.tsx`)
- **Purpose:** inbox-style notification list.
- **Accessibility:** each row is a real `<button type="button">` (fixed during this session's accessibility audit — previously a non-semantic `<div onClick>`), marking a notification read on click.
- **Missing:** "read" state is local only; reloading resets all notifications to their seeded read/unread state.

### Billing (`app/(app)/billing/page.tsx`)
See [Billing](#19-billing).

### Settings (`app/(app)/settings/page.tsx`)
- **Purpose:** studio name/email form (Zod-validated), appearance (light/dark/system `ToggleGroup` wired to `next-themes`), notification preference switches (local state only), and a "Delete workspace" `AlertDialog`.
- **Note:** the delete-workspace confirm action deliberately shows `toast.error("This is a prototype — workspace deletion is disabled")` rather than doing anything destructive.

### Profile (`app/(app)/profile/page.tsx`)
- **Purpose:** name/email edit form (Zod-validated), stat cards, avatar with a non-functional "Change photo" button (toast only).

### Help (`app/(app)/help/page.tsx`)
- **Purpose:** searchable FAQ accordion + a contact form.
- **Note:** the contact form uses `react-hook-form` with only a `required` HTML validation rule — no Zod schema (inconsistent with Profile/Settings/Auth forms, which all use Zod).

### Editor (`app/(editor)/editor/[assetId]/page.tsx` → `EditorWorkspace`)
The most complex screen in the app — see [Features → Photo Editor](#8-features) for a full breakdown.

---

## 7. Components

### UI Primitives (`components/ui/`)
Thin, styled wrappers around `@base-ui/react` primitives (shadcn/ui conventions), each exporting a `data-slot` for CSS targeting: `accordion`, `alert`, `alert-dialog`, `avatar`, `badge`, `breadcrumb`, `button` (`Button`, `buttonVariants`), `calendar`, `card`, `chart`, `checkbox`, `collapsible`, `command`, `dialog`, `drawer`, `dropdown-menu`, `hover-card`, `input`, `input-group`, `label`, `navigation-menu`, `popover`, `progress`, `radio-group`, `scroll-area`, `select`, `separator`, `sheet`, `skeleton`, `slider`, `sonner` (Toaster), `switch`, `table`, `tabs`, `textarea`, `toggle`, `toggle-group`, `tooltip`.

Notably unused anywhere in the app today: `accordion` is used only on the Help page; `breadcrumb`, `calendar`, `collapsible`, `hover-card`, `navigation-menu`, `radio-group`, `scroll-area` have **no call sites** in `app/` or `features/` — they exist in the design system but aren't consumed by any current screen.

### Common Components (`components/common/`)
| Component | Purpose |
|---|---|
| `PageHeader` | Eyebrow + title + description + right-aligned actions slot — used by every page |
| `SectionCard` | `Card` wrapper with title/description/action header, used for grouped content blocks |
| `StatCard` | Icon + label + value + optional up/down trend |
| `EmptyState` | Icon + title + description + optional action, for zero-result states |
| `ErrorState` | Icon + title + description + retry button, for React Query error states |
| `Skeletons` (`GridSkeleton`, `ListSkeleton`, `StatRowSkeleton`) | Loading placeholders |
| `PhotoThumb` | `next/image` wrapper around `picsumUrl()` — the app's stand-in for all "photo" imagery |
| `AreaTrendChart<T>` | Generic Recharts area chart (used by Dashboard and Analytics) |
| `ApplyStyleDialog` | Shared "pick a project to apply this preset/LUT/action to" dialog |

### Layout Components (`components/layout/`)
`AppShell`, `Sidebar`, `Topbar`, `CommandPalette` — see [Layouts](#5-layouts).

### Feature Components (by feature)
| Feature | Components |
|---|---|
| **marketing** | `MarketingNav`, `MarketingFooter`, `Hero`, `FeatureGrid`, `WorkflowSteps`, `Testimonials`, `CtaBand`, `PricingTable` |
| **auth** | `SignInForm`, `SignUpForm`, `SocialButtons` |
| **dashboard** | `ActivityChart`, `AiActivityFeed` |
| **projects** | `ProjectCard` |
| **import** | `DropzoneArea`, `ImportFileRow`, `ImportSummary` |
| **culling** | `CullingToolbar`, `CullingGrid`, `CullingCell`, `InspectorDialog` |
| **editor** | `EditorWorkspace`, `EditorTopbar`, `ToolDock`, `EditorCanvas`, `Filmstrip`, `InspectorPanel`, `AdjustmentSlider`, `AiToolDock`, `Histogram` |
| **presets** | `PresetCard`, `PresetDetailDialog`, `GeneratePresetDialog` |
| **luts** | `LutCard` |
| **galleries** | `GalleryCard`, `CreateGalleryDialog`, `GalleryDetail`, `PublicGalleryView`, `PublicGalleryGrid` |
| **analytics** | `ProjectTypeChart` |

No dedicated "AI Components" or "Billing Components" directories exist as such — AI-related UI lives inside the editor (`AiToolDock`) and culling (`recommended` badges) features; billing UI is the `PricingTable` component reused across marketing, `/pricing`, and `/billing`.

---

## 8. Features

| Feature | Purpose | Implementation | Missing functionality | Related pages |
|---|---|---|---|---|
| **Marketing** | Public site: hero, features, workflow, testimonials, pricing, footer | Static content + Framer Motion scroll-in animations | Legal links (`Privacy`/`Terms`/`Security`) are `href="#"` placeholders | `/`, `/pricing` |
| **Auth** | Sign in / sign up | Zod-validated forms, `mockDelay`, toast, redirect to `/dashboard`; mocked Google/Apple buttons | No real session/token issuance; "Forgot password?" is a `href="#"` placeholder; no email verification | `/sign-in`, `/sign-up` |
| **Dashboard** | Studio-wide snapshot | React Query aggregate (`fetchDashboardOverview`) combining projects/galleries/activity | — | `/dashboard` |
| **Projects** | Full project catalog with filter/search | React Query + client-side filtering | No pagination or sort | `/projects` |
| **Import** | Bring in a shoot | Real EXIF parsing for dropped files; simulated upload/analyze pipeline; "sample shoot" shortcut | Files aren't actually uploaded anywhere; duplicate detection is a same-file-size heuristic | `/import` |
| **AI Culling** | Score, flag, and shortlist frames | Deterministic scoring baked into mock data generation (`generateProjectImages`); flags stored in a Zustand override map | Flags aren't persisted server-side; scoring is not a real ML model | `/culling` |
| **Photo Editor** | Non-destructive tone/color adjustment + simulated AI retouching | Zustand store with undo/redo history stack; CSS `filter()` approximation of edits (not real pixel processing); 8 mocked AI tools with randomized durations | Edits are CSS filters only — no real image processing/export of edited pixels; edits aren't persisted beyond the session | `/editor/[assetId]` |
| **Preset Library / Generator** | Reusable color grades; "learn a style" from a project | Preset apply via `ApplyStyleDialog`/`PresetDetailDialog`; generation is a randomized-delay mock that fabricates plausible adjustment values | Generated presets live in a module-level in-memory array — lost on reload | `/presets` |
| **LUT Library** | `.cube` LUT catalog | Same apply-to-project pattern as presets | Upload is a toast-only stub | `/luts` |
| **Photoshop Actions** | `.atn` action catalog | Synchronous mock list, reuses `ApplyStyleDialog` | Not wrapped in React Query (inconsistent with rest of app) | `/actions` |
| **Batch Editing** | Apply preset + AI actions across a whole project at once | `useMutation` around `runBatchJob` | Selected preset is not actually used in the mock result | `/batch` |
| **Exports** | Export queue with progress | Table (TanStack Table) + `setInterval`-driven progress simulation | No real file generation/download; "Download" buttons only toast | `/exports` |
| **Client Galleries** | Deliver a branded, favoritable set to a client | Full CRUD-like flow (create, view, favorite, view-count tracking) against mock data | Favorites/view counts reset on server restart (in-memory only) | `/galleries`, `/galleries/[id]`, `/gallery/[token]` |
| **Team** | Manage members/roles/invites | Local component state only | No persistence; no real invite email; no RBAC enforcement | `/team` |
| **Analytics** | Studio performance trends | Deterministic seeded charts | Several stat values are hard-coded, not derived | `/analytics` |
| **AI Activity** | Log of every AI job | Filterable list over mock data | — | `/ai-activity` |
| **Billing** | Plan management + invoices | `PricingTable` + mock invoice list | No real payment processor; "Manage payment method" is a toast stub | `/billing`, `/pricing` |
| **Notifications** | Inbox-style alerts | Local state, mark-read on click/mark-all | Not persisted | `/notifications` |
| **Settings** | Studio profile, theme, notification prefs, danger zone | Zod form + `next-themes` + local switches + `AlertDialog` | Delete workspace is an intentional dead end | `/settings` |
| **Profile** | User's own profile | Zod form | "Change photo" is a toast stub | `/profile` |
| **Help** | FAQ + contact | Client-side filter + a non-Zod form | — | `/help` |
| **Admin** | Security policy switches, audit log | Static/mock data, decorative switches | No real policy enforcement | `/admin` |
| **Command Palette** | Global ⌘K navigation | `cmdk`, navigates to any nav item | Doesn't search projects/presets/etc., only static nav items (despite the placeholder text implying it does) | Global (all `(app)` pages) |

---

## 9. State Management

### React Query (server state)
Configured once in `components/providers/providers.tsx`:
```ts
new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, refetchOnWindowFocus: false, retry: 1 },
  },
})
```
Every feature's "data fetching" goes through `useQuery`/`useMutation` calling a `*-service.ts` function, which in turn calls into `lib/mock/*` behind an artificial `mockDelay`. Query keys are hand-rolled arrays (e.g. `["culling","images",projectId]`, `["catalog","projects"]`) — there's no centralized query-key factory, and some features reuse the same logical data under different keys (e.g. `["catalog","projects"]` is used ad hoc from at least 6 different components instead of a single shared hook).

### Zustand (client/UI state)
Three independent stores, each scoped to a feature:
| Store | File | Manages |
|---|---|---|
| `useShellStore` | `features/shell/shell-store.ts` | Sidebar collapsed state, command palette open/closed |
| `useCullingStore` | `features/culling/culling-store.ts` | Per-image flag overrides, active image, inspector open state, active filter |
| `useEditorStore` | `features/editor/editor-store.ts` | Current adjustments, undo/redo history stack, active tool/panel, zoom, before/after compare position, per-tool AI running/completed maps |

None of the three stores use persistence middleware — all reset on a full page reload.

### Local component state
Used liberally for form inputs, dialog open/closed flags, and — notably — for data that reads as if it should be server state but isn't wired to a mutation: Team member list, Notification read state, Settings notification toggles. See [Known Issues](#23-known-issues).

### No global "current user" / auth context
`getCurrentUser()` (`lib/mock/team.ts`) is called directly, page-by-page, wherever the current user is needed (Topbar, Profile, Settings, Admin) — there's no `AuthProvider`/context wrapping the app.

---

## 10. Forms

| Form | Location | Library | Schema | Notes |
|---|---|---|---|---|
| Sign in | `features/auth/components/sign-in-form.tsx` | react-hook-form + Zod | `email`, `password` (min 8), `remember` | `remember` is a `Controller`-wrapped `Checkbox`; submit is fully mocked |
| Sign up | `features/auth/components/sign-up-form.tsx` | react-hook-form + Zod | `name`, `studio`, `email`, `password` (min 8), `agree` (must be true) | `agree` uses `.refine()`; submit is fully mocked |
| Profile | `app/(app)/profile/page.tsx` | react-hook-form + Zod (`@hookform/resolvers/zod`) | `name`, `email` | Submit just awaits `mockDelay` + toast, no persistence |
| Settings — studio details | `app/(app)/settings/page.tsx` | react-hook-form + Zod | `studioName` (min 2), `email` | Same mock-submit pattern |
| Help — contact | `app/(app)/help/page.tsx` | react-hook-form (no Zod) | `message` (native `required` only) | The one form in the app that doesn't use a Zod schema |
| Team — invite member | `app/(app)/team/page.tsx` | Plain `useState`, no react-hook-form | none | Simplest form in the app; no validation beyond a truthy email check |
| Batch / Exports / Galleries / Presets "select a project" controls | various | Plain `useState` via `Select` | none | Not technically forms — single-field pickers driving a mutation |

All Zod-validated forms follow the same submission shape: `handleSubmit(onSubmit)` → `await mockDelay(ms)` → `toast.success(...)`. None of them call a real mutation or persist data.

---

## 11. API Layer

### `lib/api/client.ts`
A single Axios instance:
```ts
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api",
  timeout: 15_000,
});
```
The file's own comment states it is "Not yet in active use" — a placeholder for a future FastAPI backend. **No code anywhere imports `apiClient`.**

### `lib/services/catalog-service.ts`
The most widely shared service — `fetchCullableProjects`, `fetchAllProjects`, `fetchProjectImages`, `fetchProject`, `applyStyleToProject`. Consumed directly (via ad hoc `useQuery` calls) from Batch, Exports, Galleries dialogs, Presets dialogs, and re-exported by `features/culling/services/culling-service.ts` and `features/editor/hooks/use-editor-data.ts`.

### Feature-level services
Each feature that needs data defines a thin `*-service.ts` that calls into `lib/mock/*`, adds a `mockDelay`, and returns typed data: `features/dashboard/services/dashboard-service.ts`, `features/galleries/services/galleries-service.ts`, `features/presets/services/presets-service.ts`, `features/luts/services/luts-service.ts`, `features/batch/services/batch-service.ts`, `features/exports/services/exports-service.ts`.

### Caching & mutations
- Query keys are plain arrays, no factory/shared constants.
- Mutations that create data (`useCreateGallery`, `useGeneratePreset`) call `queryClient.invalidateQueries` on success to refetch the relevant list.
- `useToggleFavorite` invalidates both the public-gallery query and the studio-side galleries list, keeping favorite counts in sync between the two surfaces.
- No optimistic updates anywhere — all mutations wait for the mocked round-trip before updating the UI.

---

## 12. Hooks

| Hook | File | Parameters | Returns | Purpose |
|---|---|---|---|---|
| `useDashboardOverview` | `features/dashboard/hooks/use-dashboard-overview.ts` | — | `UseQueryResult<DashboardOverview>` | Aggregate dashboard stats/series/recent activity |
| `useCullableProjects` | `features/culling/hooks/use-culling-data.ts` | — | `UseQueryResult<Project[]>` | Projects eligible for culling |
| `useProjectImages` | `features/culling/hooks/use-culling-data.ts` | `projectId?: string` | `UseQueryResult<PhotoAsset[]>` | Images for the active culling project (`enabled: !!projectId`) |
| `useEditorProject` | `features/editor/hooks/use-editor-data.ts` | `projectId?: string` | `UseQueryResult<Project>` | Project metadata for the editor topbar |
| `useEditorImages` | `features/editor/hooks/use-editor-data.ts` | `projectId?: string` | `UseQueryResult<PhotoAsset[]>` | Filmstrip + navigation data |
| `useGalleries` | `features/galleries/hooks/use-galleries.ts` | — | `UseQueryResult<Gallery[]>` | Gallery list |
| `useGalleryDetail` | `features/galleries/hooks/use-galleries.ts` | `id?: string` | `UseQueryResult<{gallery, project, images}>` | Studio-side gallery detail |
| `usePublicGallery` | `features/galleries/hooks/use-galleries.ts` | `token?: string` | `UseQueryResult<{gallery, project, images}>` | Public client-facing gallery |
| `useCreateGallery` | `features/galleries/hooks/use-galleries.ts` | — | `UseMutationResult` | Creates a gallery, invalidates `["galleries"]` |
| `useToggleFavorite` | `features/galleries/hooks/use-galleries.ts` | `token: string` | `UseMutationResult` | Toggles a favorite, invalidates both gallery queries |
| `usePresets` | `features/presets/hooks/use-presets.ts` | — | `UseQueryResult<Preset[]>` | Preset library |
| `useGeneratePreset` | `features/presets/hooks/use-presets.ts` | — | `UseMutationResult` | Simulated AI style-learning, invalidates `["presets"]` |
| `useLuts` | `features/luts/hooks/use-luts.ts` | — | `UseQueryResult<LutItem[]>` | LUT library |
| `useImportQueue` | `features/import/hooks/use-import-queue.ts` | — | `{files, addFiles, addSampleShoot, reset, stats}` | Drives the entire Import page's file pipeline simulation, including real EXIF parsing |

All hooks above are thin `useQuery`/`useMutation` wrappers except `useImportQueue`, which is a self-contained stateful pipeline (the most complex hook in the codebase).

---

## 13. Providers

Single composed provider in `components/providers/providers.tsx`, mounted once by the root layout:

```
<ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {children}
      <Toaster position="bottom-right" richColors />
    </TooltipProvider>
  </QueryClientProvider>
</ThemeProvider>
```

| Provider | Source | Responsibility |
|---|---|---|
| `ThemeProvider` | `next-themes` | Toggles a `.dark` class on `<html>`; `defaultTheme="light"` so new sessions start light (fixed earlier in this project's history — previously defaulted to `"dark"`, which caused an apparent "Chrome renders darker than Safari" bug that was actually per-browser `localStorage` divergence, not a rendering bug); `enableSystem` lets users explicitly opt into following OS preference via the Settings page |
| `QueryClientProvider` | `@tanstack/react-query` | Supplies the single `QueryClient` (created once via `useState`) used by every hook in §12 |
| `TooltipProvider` | `components/ui/tooltip.tsx` (wraps `@base-ui/react/tooltip`) | Shared tooltip delay/config for every `Tooltip` in the app (used heavily by the collapsed Sidebar) |
| `Toaster` | `sonner` via `components/ui/sonner.tsx` | Renders every `toast.*()` call app-wide; theme-aware via `useTheme()` internally |

There is no `AuthProvider`, `RBACProvider`, or feature-scoped context provider anywhere else in the app.

---

## 14. Design System

### Color tokens (`app/globals.css`)
Tailwind v4's CSS-native theme — there is no `tailwind.config.ts`; all design tokens are defined in `app/globals.css`'s `@theme inline` block plus `:root`/`.dark` custom properties, all in OKLCH:

| Token | Light | Dark | Notes |
|---|---|---|---|
| `--background` | `oklch(0.98 0.006 75)` | `oklch(0.145 0.006 55)` | Warm off-white / near-black |
| `--foreground` | `oklch(0.19 0.012 55)` | `oklch(0.96 0.006 70)` | |
| `--primary` | `oklch(0.53 0.16 45)` | `oklch(0.62 0.17 45)` | A warm, saturated orange/terracotta hue (~45°) — the app's single brand accent, used for CTAs, links, focus rings, active nav states |
| `--secondary`, `--muted`, `--accent` | warm-neutral variants | warm-neutral dark variants | |
| `--destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | |
| `--chart-1` … `--chart-5` | 5 distinct hues | 5 distinct hues | Used by Recharts-based charts |
| `--sidebar*` | separate token set | separate token set | Sidebar has its own background/border/accent tokens distinct from the main surface |

`color-scheme: light` / `color-scheme: dark` are declared on `:root`/`.dark` respectively (added during this project's history to keep native form controls/scrollbars consistent with the active theme across browsers).

### Typography
- **Sans (body):** Inter, via `next/font/google`, CSS var `--font-inter`.
- **Heading:** Space Grotesk, CSS var `--font-space-grotesk`, applied via `font-heading` utility — used for every `h1`–`h3` and card title.
- **Mono:** Geist Mono, CSS var `--font-geist-mono` — used for numeric/technical values (EXIF data, currency, percentages).

### Radii
A single `--radius: 1rem` base, with `--radius-sm` through `--radius-4xl` derived as multiples/fractions of it (`calc(var(--radius) * 0.6)` … `* 2.6`) — one knob controls the whole app's corner rounding scale.

### Custom utility classes (`@layer components` in `globals.css`)
| Class | Purpose |
|---|---|
| `.glass-surface` | Translucent, blurred header/panel background (`backdrop-blur-xl` + `bg-popover/70`) |
| `.surface-card` | The app's default card treatment — border + a soft two-layer inset/drop shadow |
| `.glow-ring` | Soft colored box-shadow "glow" applied to primary CTA buttons |
| `.text-gradient` | Gradient text clip (foreground → primary) used on the marketing hero headline |
| `.mesh-bg` | Multi-radial-gradient decorative background (marketing hero, auth page, public gallery header) |
| `.grain-overlay` | SVG-fractal-noise pseudo-element overlay for a subtle film-grain texture |

### Icons
`lucide-react` exclusively — no other icon set, no custom SVG icon components except the two hand-drawn `GoogleIcon`/`AppleIcon` SVGs in `SocialButtons`.

### Animation
- `framer-motion` for marketing page scroll/entrance animations (`Hero`, `WorkflowSteps`).
- `tw-animate-css` utility classes drive Base UI popup open/close transitions (`data-open:animate-in`, `data-closed:animate-out`, etc.) across Dialog/Sheet/DropdownMenu/Select/AlertDialog.

### Buttons
`components/ui/button.tsx` — CVA-driven variants (`default`, `outline`, `secondary`, `ghost`, `destructive`, `link`) × sizes (`default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`). Wraps `@base-ui/react/button`, which enforces real `<button>` semantics by default (`nativeButton=true`). Anywhere a "button" needs to be a navigational link, the codebase applies `buttonVariants()` directly to a `next/link` `<Link>` rather than passing a `Link` through `Button`'s `render` prop — this is the documented-correct Base UI pattern (confirmed against the vendored Base UI docs) and was standardized across the app during this project's history.

### Charts
`components/ui/chart.tsx` wraps Recharts with a `ChartContainer`/`ChartTooltip`/`ChartLegend` convention driven by a `ChartConfig` object that maps data keys to CSS-variable-backed colors (`var(--color-<key>)`), so chart colors always resolve to the active theme's `--chart-*` tokens.

### Tables, Dialogs, Drawers
Standard shadcn/Base UI wrapper patterns — see [Components](#7-components) for the full primitive list.

---

## 15. AI Features

All "AI" behavior in this application is **simulated** — there is no model inference, no ML backend, and no real image processing. Every AI feature is a deterministic-looking mock built from either seeded pseudo-random generation or a fixed-shape response after an artificial delay.

| Feature | Where | How it's simulated |
|---|---|---|
| **AI Culling / Scoring** | `lib/mock/images.ts` (`generateProjectImages`) | Each photo's `aiScore`, `sharpness`, `isBlurry`, `isDuplicate`, `eyesOpen`, and `recommended` flags are computed once at generation time from a seeded RNG formula (e.g. `recommended = aiScore >= 72 && !isBlurry && !isDuplicate`) — stable per project/session, not a real vision model |
| **AI Retouching tools** (Skin, Teeth, Eyes, Hair, Outfit, Background, Glow, Sharpen) | `features/editor/components/ai-tool-dock.tsx` + `features/editor/constants.ts` | Clicking a tool starts a randomized timer (`durationMs` range per tool) via `mockDelayInRange`, then marks it "Applied"; the actual visual output is a small, cumulative brightness/contrast nudge in `computeFilterCss` (`polish = min(completedCount * 0.012, 0.08)`) layered onto the CSS `filter()` string — not per-pixel retouching |
| **Preset Learning / Generation** | `features/presets/services/presets-service.ts` | `generateStylePreset` fabricates a plausible-looking adjustment set (fixed values) and a randomized "analyzed images" count after a 1.8–3.2s delay |
| **Batch AI Actions** | `features/batch/services/batch-service.ts` | `runBatchJob` just echoes back the requested action count and a randomized duration |
| **AI Activity Log** | `lib/mock/ai-activity.ts` | 40 seeded entries across projects/actions/statuses, used to populate Dashboard, AI Activity page, and Admin's audit log |

The non-destructive edit **history stack** (undo/redo) in `useEditorStore` is real application logic (not mocked) — it's a genuine array-based history of `EditAdjustments` snapshots.

---

## 16. Assets

- **Images:** none are bundled locally. All "photos" are generated on the fly from `https://picsum.photos/seed/<seed>/<w>/<h>` (`lib/mock/images.ts`'s `picsumUrl`), and all avatars from `https://i.pravatar.cc/150?u=<seed>`. Both domains are allow-listed in `next.config.ts`'s `images.remotePatterns`.
- **Icons:** `lucide-react` component icons throughout; two hand-written inline SVGs for Google/Apple brand marks (`SocialButtons`).
- **Logo:** there is no logo image asset — the "Mida.ai" mark is a Lucide `Aperture` icon inside a small rounded `bg-primary` square, repeated inline everywhere a logo is needed (Sidebar, MarketingNav, Auth layout, Public gallery header).
- **Illustrations:** none.
- **Lottie animations:** none (no Lottie dependency installed).
- **Fonts:** Inter, Space Grotesk, Geist Mono — all loaded via `next/font/google` in `app/layout.tsx`, no self-hosted font files.
- **`public/` directory:** contains only the five default Next.js `create-next-app` boilerplate SVGs (`file.svg`, `vercel.svg`, `next.svg`, `globe.svg`, `window.svg`) — none of them are referenced anywhere in the app; they are dead files left over from project scaffolding.

---

## 17. Mock Data

`lib/mock/` is the application's entire data layer today — effectively a fake backend implemented as pure TypeScript modules.

| File | Purpose |
|---|---|
| `rng.ts` | `Rng` class (mulberry32 PRNG seeded by a string hash) + `seededRng(seed)` factory — the foundation that makes all mock data **deterministic and stable** across re-renders and reloads within the same server process (same seed ⇒ same generated data) |
| `constants.ts` | Static name pools: studio/photographer/client names, shoot locations, camera/lens models, preset/LUT/action names, face-detection person labels, AI activity action labels |
| `images.ts` | `generateProjectImages` — builds a full `PhotoAsset[]` per project (EXIF, AI score, blur/duplicate/eyes-open flags, detected faces), cached per `projectId` in a module-level `Map` |
| `projects.ts` | 14 hand-authored project seeds (name/type/image count) expanded into full `Project` objects; cached in a module-level variable |
| `presets.ts` | Preset library (10 named presets with category/description/adjustment values) |
| `luts.ts` | LUT library (8 named LUTs with mood/intensity) |
| `actions.ts` | Photoshop Action library (8 named actions with category/step count) |
| `galleries.ts` | Builds one `Gallery` per non-"importing" project, picking a random subset of non-blurry/non-duplicate images as the gallery contents |
| `team.ts` | 8 team members derived from the photographer name pool, first one always `owner` |
| `notifications.ts` | Seeded notification feed across all 5 `NotificationKind`s |
| `billing.ts` | `PLANS` (4 hard-authored pricing tiers) + 8 seeded invoices |
| `ai-activity.ts` | 40 seeded AI job log entries |
| `exports.ts` | 10 seeded export jobs, one derived project each |
| `delay.ts` | `mockDelay(ms)` (± jitter) and `mockDelayInRange(min,max)` — simulate network latency for every mocked "API call" |
| `index.ts` | Barrel re-export of everything above |

Data generated by `projects.ts`, `images.ts`, `galleries.ts`, `billing.ts` is cached in module-level variables/`Map`s the first time it's requested, so it stays stable for the lifetime of the Node process (dev server) but is **not** persisted to disk or a database — a server restart regenerates it from the same seeds (so it looks identical), while any user-driven mutations layered on top (team edits, notification read-state, generated presets) are lost.

---

## 18. Authentication

**There is no real authentication system.** This section documents what exists today, not a target design.

- **Login (`SignInForm`):** Zod-validated email/password + "remember me" checkbox. On submit: `await mockDelay(700)` → `toast.success("Welcome back")` → `router.push("/dashboard")`. No credential is actually checked against anything.
- **Signup (`SignUpForm`):** Zod-validated name/studio/email/password/terms-agreement. Same mock-and-redirect pattern.
- **Social auth (`SocialButtons`):** "Google"/"Apple" buttons simulate a provider round-trip (`mockDelay(900)`) and redirect — no OAuth is wired up.
- **Session management:** none. There is no cookie, JWT, or session store anywhere in the codebase. `getCurrentUser()` (`lib/mock/team.ts`) simply returns the first seeded team member (the "owner") on every call, from any page, with no relationship to whatever the user typed into the sign-in form.
- **Protected routes:** none. There is no `middleware.ts` anywhere in the project, and no client-side redirect/guard on any `(app)` route — every authenticated page is reachable by directly navigating to its URL without ever signing in.
- **RBAC:** `TeamMember.role` (`owner`/`editor`/`viewer`) exists as a data field and drives one piece of UI (the role-change dropdown trigger is `disabled` for the `owner` row on `/team`), but nothing in the app actually restricts *any* page, action, or data based on role.
- **Mock authentication surface:** entirely client-side and cosmetic — appropriate for a design/product prototype, not for a production launch as-is.

---

## 19. Billing

- **Plans:** `PLANS` in `lib/mock/billing.ts` — Free Trial ($0), Creator ($8/mo or $6/mo annual), Professional ($25/mo or $19/mo annual), Studio ($79/mo or $63/mo annual), each with an image-credit allowance and a feature list. Reused identically by the public `/pricing` page and the in-app `/billing` page (via the same `PricingTable` component, `compact` prop toggling the density).
- **Pricing display:** `PricingTable` has a local `annual`/`monthly` toggle; annual pricing is shown per-month-equivalent (already discounted in the data, not computed client-side).
- **Subscriptions:** the in-app Billing page hard-codes the "current plan" to `PLANS.find(p => p.id === "studio")` — every user is presented as being on the Studio plan regardless of anything else in the app.
- **Payments:** no payment processor (Stripe, etc.) is integrated. "Manage payment method" only shows a toast ("Redirecting to plan management…").
- **Invoices:** 8 seeded invoices (`getInvoices()`), always "Studio (annual)" at a fixed $79, mostly `paid` with a small chance of one `pending`. "Download" per invoice only shows a toast.
- **Upgrade/downgrade flow:** selecting a different plan on the compact `PricingTable` inside `/billing` renders the same CTA buttons as the public pricing page (which link to `/sign-up`) — there is no actual in-app upgrade/downgrade action wired up.

---

## 20. Analytics

- **Charts:** `AreaTrendChart` (generic, reused by Dashboard's "Processing activity" and Analytics' "Turnaround time") and `ProjectTypeChart` (bar chart of total images by shoot type, colored by the 5 `--chart-*` tokens).
- **Metrics/KPIs shown:** active projects, images culled (14-day rolling, summed from a seeded 14-point series), gallery views (summed across all galleries), AI hours saved (derived as `imagesCulledThisMonth / 45`), average turnaround hours (from a seeded 12-week decaying trend), editing time saved / client satisfaction / subscription retention (all **hard-coded percentages** on the Analytics page, not derived from any underlying series).
- **Dashboard widgets:** 4 `StatCard`s + activity chart + AI activity feed + recent projects grid + quick-action shortcuts.
- **No real analytics/telemetry pipeline** (no event tracking, no analytics SDK) is integrated anywhere in the app — every number is either summed from seeded mock records or hard-coded.

---

## 21. Accessibility Audit

This audit reflects the current state of the codebase, including fixes already applied earlier in this project's history (Base UI button-semantics pass and a targeted keyboard-accessibility pass), plus additional observations from this documentation pass.

### Already addressed (verified in code)
- Every place a `Button` component previously received a `render={<Link .../>}` (which strips native `<button>` semantics per Base UI's own guidance) has been converted to a `Link` styled with `buttonVariants()` directly — preserving correct anchor semantics for navigation actions.
- `features/culling/components/culling-cell.tsx` — a `role="button"` grid cell — handles both `Enter` (open) and `Space` (activate, with `preventDefault()` to stop page scroll), matching expected `role="button"` keyboard behavior.
- `app/(app)/notifications/page.tsx` — notification rows are real `<button type="button">` elements (previously a non-semantic `<div onClick>`), giving them native focus, keyboard activation, and screen-reader button semantics for free.

### Open observations (not yet addressed)
- **Mobile menu toggle** (`MarketingNav`) is a bare `<button>` with an icon and no `aria-label`/`aria-expanded`/`aria-controls` — a screen reader announces it only as "button," not "Open menu" or its expanded state.
- **Theme toggle** (`Topbar`) is an icon-only `Button` with no `aria-label` — relies entirely on the sun/moon icon swap for meaning.
- **Adjustment slider reset control** (`features/editor/components/adjustment-slider.tsx`) uses a `title` attribute only ("Reset") for its icon-less numeric reset button — `title` tooltips are not reliably exposed to all screen readers/touch users; an `aria-label` would be more robust.
- **Command palette** and mobile `Sheet` menu were not verified for full focus-trap/`Escape`-to-close behavior beyond what Base UI provides by default.
- **Color contrast** has not been formally measured against WCAG AA (e.g. `text-muted-foreground` on various surface tones); the warm off-white/near-black OKLCH palette is visually high-contrast but no automated contrast audit has been run.
- **Decorative-only `Switch` controls** on the Admin page (two of three are effectively non-functional/disabled) don't communicate their non-functional nature to assistive tech beyond the native `disabled` state on one of them.

No `eslint-plugin-jsx-a11y`-style lint failures are currently reported by `npm run lint` (0 errors); the observations above are manual-review findings, not automated lint failures.

---

## 22. Performance Audit

- **Virtualization:** the Culling grid (`features/culling/components/culling-grid.tsx`) uses `@tanstack/react-virtual` with a responsive column count (window-width breakpoints) and a fixed row-height estimate — the one place in the app doing real large-list virtualization, appropriate given projects can have 600+ images.
- **Image optimization:** `next/image` is used everywhere except `features/import/components/import-file-row.tsx`, which intentionally uses a raw `<img>` (with an ESLint disable comment) for user-dropped-file blob URLs, since `next/image` can't optimize local `URL.createObjectURL()` sources — a correct, deliberate exception.
- **React Query caching:** a single shared 60s `staleTime` and `refetchOnWindowFocus: false` reduce redundant refetches, but the same logical data (e.g. cullable projects) is fetched under the same query key from many independent components without a shared custom hook, which is a maintainability smell more than a runtime performance problem (React Query dedupes identical in-flight/cached keys automatically).
- **React Compiler warnings (pre-existing, non-blocking):** ESLint flags `useReactTable()` (`app/(app)/exports/page.tsx`) and `useVirtualizer()` (`features/culling/components/culling-grid.tsx`) as "incompatible library" — the React Compiler cannot safely auto-memoize components consuming these third-party hooks, so those two components fall back to non-compiled rendering. This is expected/acceptable, not a bug.
- **Editor canvas:** re-renders the full-resolution `next/image` twice (before/after compare slider) on every adjustment; the `filter` CSS string is recomputed on every Zustand `adjustments` change but the visual effect is GPU-composited (CSS filters), so this is cheap relative to any real pixel processing.
- **Bundle size:** `electron`, `electron-builder`, and `electron-is-dev` are listed in `dependencies` (not `devDependencies`) despite having zero usage in the Next.js web app — this doesn't affect the browser bundle (Next.js tree-shakes/doesn't bundle unused server-side-only Node packages into client bundles), but it does inflate `node_modules` install size and `npm install` time unnecessarily, and is worth revisiting.
- **No explicit code-splitting/lazy-loading** beyond Next.js's automatic per-route splitting — no `next/dynamic` calls were found anywhere in the codebase (e.g. the Recharts-heavy chart components and the `react-photo-view` lightbox are not lazy-loaded, though they're only used on pages that already need them).

---

## 23. Known Issues

| Issue | Location | Severity | Recommendation | Status |
|---|---|---|---|---|
| No route protection — every `(app)` and `(editor)` page is reachable without signing in | Whole app (no `middleware.ts`) | High | Add auth middleware/session check once real auth exists | Open |
| Auth is fully mocked; no real session/credential check | `features/auth/*` | High (if launching for real) | Wire to a real auth provider/backend | Open (by design, prototype stage) |
| Electron dependencies installed but entirely unwired (no main process, no entry point, no builder config) | `package.json` dependencies | Medium | Either build out the Electron shell or remove the three packages until needed | Open |
| `husky`/`lint-staged` installed but not configured (no `.husky/`, no config block) | `package.json` devDependencies | Low | Either configure the git hooks or remove the unused packages | Open |
| `lib/api/client.ts` (Axios) built but never imported/used anywhere | `lib/api/client.ts` | Low | Fine to leave as a forward-compatible seam; flag if it goes stale | Open (intentional per its own comment) |
| Team member invites/role changes/removals are local-only state, not persisted | `app/(app)/team/page.tsx` | Medium | Route through a mutation + service once a backend exists | Open |
| Notification read-state is local-only, resets on reload | `app/(app)/notifications/page.tsx` | Low | Same as above | Open |
| Generated presets stored in a module-level array, lost on server restart | `features/presets/services/presets-service.ts` | Low | Persist once a backend exists | Open (acceptable for a mock layer) |
| Batch Editing's selected preset is never passed to the mock job runner | `app/(app)/batch/page.tsx`, `features/batch/services/batch-service.ts` | Low | Pass `presetId` through once batch jobs do something with it | Open |
| Several Analytics stat values are hard-coded percentages, not derived from data | `app/(app)/analytics/page.tsx` | Low | Derive from the same series/mock data as the rest of the page, or clearly mark as illustrative | Open |
| Command palette only searches static nav items, not projects/presets/etc. | `components/layout/command-palette.tsx` | Low | Either narrow the placeholder copy or extend search scope | Open |
| `public/` contains only unused default Next.js boilerplate SVGs | `public/` | Trivial | Remove, or replace with real brand assets | Open |
| Several installed libraries have zero call sites (`react-resizable-panels`, `react-grid-layout`, `react-use`, `date-fns`, `react-day-picker`'s `Calendar` component, several `components/ui/*` primitives like `breadcrumb`, `calendar`, `collapsible`, `hover-card`, `navigation-menu`, `radio-group`, `scroll-area`) | `package.json`, `components/ui/*` | Low | Prune unused dependencies, or note them as "available but not yet used" design-system primitives | Open |
| Help page's contact form is the only form not using a Zod schema | `app/(app)/help/page.tsx` | Trivial | Align with the rest of the app's form conventions | Open |
| No test suite of any kind (unit, integration, or e2e) | whole project | Medium | Introduce Vitest/Playwright coverage, starting with `lib/mock` generators and the culling/editor stores | Open |

---

## 24. Future Improvements

**Architecture**
- Introduce a real backend (the `NEXT_PUBLIC_API_URL`/`apiClient` seam already exists) and migrate each `*-service.ts` from `lib/mock/*` calls to real HTTP calls one feature at a time — the React Query hook layer was clearly designed to make this a low-risk, incremental swap.
- Add a `middleware.ts` (or equivalent route-group guard) once real sessions exist, so `(app)`/`(editor)` routes actually require authentication.
- Consolidate the many ad hoc `useQuery(["catalog","projects"], fetchCullableProjects)` call sites scattered across Batch/Exports/Galleries/Presets dialogs into a single shared hook to reduce duplication and make future cache-key changes safer.
- Decide the fate of the Electron dependencies: either commit to a desktop shell (add a `main` process, preload script, and `electron-builder` config) or remove them to shrink `node_modules`.

**UX**
- Persist Team/Notifications/Presets state so refreshing the page doesn't silently discard in-session edits (a common source of "did that actually save?" confusion even in a prototype).
- Make the Command Palette's search scope match its placeholder copy ("Jump to a page, project, or action…") by including projects/presets/galleries, not just static nav items.
- Give Batch Editing's preset selection an actual effect, or remove the control until it does something.

**Accessibility**
- Add `aria-label`s to the remaining icon-only controls (mobile menu toggle, theme toggle, slider reset buttons) called out in [§21](#21-accessibility-audit).
- Run a proper automated contrast audit (e.g. axe-core) against both the light and dark OKLCH palettes.

**Performance**
- Consider `next/dynamic` for the heavier, page-specific libraries (Recharts-based charts, `react-photo-view`) if bundle analysis shows it's worthwhile.
- Revisit whether `react-resizable-panels`/`react-grid-layout`/`react-use`/`date-fns` are still planned for use; prune if not.

**Scalability**
- If the Culling grid's virtualization pattern proves useful, consider the same approach for the Projects grid and Presets/LUTs grids once catalogs grow beyond current mock volumes (14 projects, 8–10 presets/LUTs today).

**Maintainability**
- Configure `husky`/`lint-staged` (already installed) so formatting/linting actually run pre-commit, matching the intent implied by their presence in `package.json`.
- Add a test runner and start with the deterministic, pure-function-heavy `lib/mock/*` and `lib/filter-css.ts` modules, which are ideal, low-effort first targets for unit tests.

**Design consistency**
- Either wire up or intentionally prune the currently-unused `components/ui/*` primitives (`breadcrumb`, `calendar`, `collapsible`, `hover-card`, `navigation-menu`, `radio-group`, `scroll-area`) so the design system doesn't accumulate dead surface area.
- Align the Help page's contact form with the rest of the app's Zod-validated form convention.

**Developer experience**
- `README.md` is still the unmodified default `create-next-app` boilerplate (mentions the Geist font, which this project doesn't actually use — it uses Inter/Space Grotesk/Geist Mono). Replace it with real project setup notes covering the mock-data-as-backend convention and the intended real-backend migration path — this `frontend.md` can serve as its detailed architecture reference.

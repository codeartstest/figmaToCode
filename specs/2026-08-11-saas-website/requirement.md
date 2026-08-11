# Nexus — Enterprise SaaS Website (Requirement Spec)

- **Project**: Nexus — enterprise SaaS marketing website (4-page)
- **Spec date**: 2026-08-11 (revised after Figma-to-Code diff confirmation)
- **Spec owner**: pm-agent
- **Source of visual truth**: Figma design `T2MG2oOFS532DpKLXcP8gX` (node `0:1`) — Figma wins (see §10 D11)
- **Build approach**: Approach C — Foundation + Just-in-Time component extraction
- **Status**: Diff confirmed by user (Figma wins + keep extras); ready for `tasks.md` + Azure DevOps

---

## 1. Project Overview & Scope

```
+---------------------------------------------------------------+
| Project:  Nexus — enterprise SaaS marketing website (4-page)  |
| Type:     Frontend-only multi-page application (SPA + router) |
| Target:   1440px desktop, pixel-perfect (primary)            |
| Stack:    Vite + React 18 + TypeScript + MUI v6 + Emotion    |
| Routing:  react-router-dom (4 routes + /dev/catalog)         |
| Backend:  None. All data is realistic typed mock data.        |
| Dark mode: IN — navbar theme toggle (sun/moon)               |
| Flow:     Figma-to-Code (requirement.md -> figma extract/diff |
|           -> tasks.md -> Azure DevOps hierarchy -> dev agents) |
+---------------------------------------------------------------+
```

### 1.1 In scope

- **4 routed pages**, each with its own Navbar + Footer:
  - `/` Home — Hero, Trusted-by (6 logos), Features (3 cards)
  - `/pricing` Pricing — 3 tiers, segmented Monthly/Annual toggle, "Popular Choice" badge
  - `/about` About — Philosophy block ("Built by engineers, for engineers"), Stats row (4 company stats), Team grid
  - `/contact` Contact — form (name/email/message), info block
- **Dark mode**: full light + dark themes; navbar theme toggle (sun/moon icon) persists choice.
- A reusable MUI-based component library (Approach C, just-in-time extraction) verified on a `/dev/catalog` route.

### 1.2 Out of scope (dropped after Figma diff — not in the Figma design)

- Product Dashboard (KPIs, charts, tables, activity, calendar, notifications, user management) — **dropped**.
- Workflow/Process timeline — **dropped**.
- Services grid — **dropped**.
- Integrations showcase (30+ logos, connection diagram, API viz) — **dropped**.
- Testimonials — **dropped**.
- Blog/News — **dropped**.
- FAQ accordion — **dropped**.
- Newsletter CTA — **dropped**.
- Charts library (Recharts) — **dropped** (no dashboard).
- Mega-menu, navbar search, notification bell, profile dropdown — **dropped** (Figma navbar is plain links + Sign In + Get Started + theme toggle).
- Hero dashboard mockup, floating glass cards, gradient mesh — **dropped** (Figma hero is text-only).
- 1920px primary canvas — **dropped** (Figma is 1440px).
- Single long-scroll `/` — **dropped** (Figma is 4 separate pages).
- Backend, API, auth, persistence — out of scope.
- No dedicated mobile/tablet breakpoints (graceful reflow below 1440 only).

### 1.3 Brand

- **Brand name**: Nexus (confirmed by Figma file name + all logo text).
- **Aesthetic direction** (from Figma): minimal, Tailwind-inspired slate palette + blue accent; Inter/Geist/SF Pro Display typography with ExtraBold hero; generous whitespace; rounded corners; subtle shadows; light + dark themes; polished hover/focus/active micro-interaction states.

### 1.4 Figma source

- **URL**: `https://www.figma.com/design/T2MG2oOFS532DpKLXcP8gX/Nexus?node-id=0-1&m=dev&t=6YTKdKQzr9KjMGYR-1`
- **File key**: `T2MG2oOFS532DpKLXcP8gX`
- **node-id**: `0-1` (API `0:1`)
- **Extract**: `specs/2026-08-11-saas-website/figma-extract.md` (written by figma-design-agent)
- **Assets**: `src/assets/figma/` (15 exported: 4 PNG team avatars @1024² + 11 SVG icons)

---

## 2. Visual Design System (tokens + library) — Figma-faithful

All token values below are taken from the Figma extract (§figma-extract.md). They override the original spec defaults per the user's "Figma wins" decision (§10 D11).

### 2.1 Color tokens (light theme)

| Token | Value | Usage |
|---|---|---|
| `bg.primary` | `#FFFFFF` | surface/base (white) |
| `bg.subtle` | `#F8FAFC` (slate-50) | light-gray panels |
| `bg.elevated` | `#FFFFFF` | elevated surfaces (no glass in Figma) |
| `ink.strong` | `#0F172A` (slate-900) | headings / hero copy |
| `ink.base` | `#1E293B` (slate-800) | body text |
| `ink.muted` | `#475569` (slate-600) / `#64748B` (slate-500) | secondary text |
| `accent.primary` | `#3B82F6` (blue-500) | CTA / hover / focus ring |
| `accent.tint` | `#EFF6FF` (blue-50) | icon-tile backgrounds |
| `accent.hover` | `#2563EB` (blue-600) | CTA hover |
| `border.default` | `#E2E8F0` (slate-200, solid) | card + divider borders |
| `shadow.soft` | `0 4px 12px rgba(15,23,42,0.03)` | card surfaces (single-layer per Figma) |

### 2.2 Color tokens (dark theme)

| Token | Value | Usage |
|---|---|---|
| `bg.primary` | `#0F172A` (slate-900) | surface/base |
| `bg.subtle` | `#1E293B` (slate-800) | panels |
| `bg.elevated` | `#1E293B` | elevated surfaces |
| `ink.strong` | `#F8FAFC` (slate-50) | headings |
| `ink.base` | `#E2E8F0` (slate-200) | body text |
| `ink.muted` | `#94A3B8` (slate-400) | secondary text |
| `accent.primary` | `#3B82F6` (blue-500) | CTA / hover / focus ring |
| `accent.tint` | `rgba(59,130,246,0.12)` | icon-tile backgrounds |
| `border.default` | `#334155` (slate-700, solid) | card + divider borders |
| `shadow.soft` | `0 4px 12px rgba(0,0,0,0.30)` | card surfaces |

### 2.3 Typography (Inter primary; Geist / SF Pro Display fallback)

| Token | Size / Line / Weight | Usage |
|---|---|---|
| `hero.display` | 64px / 1.1 / 800 (ExtraBold) | hero H1 |
| `heading.xl` | 52px / 1.1 / 800 | page H2 (pricing/about/contact heads) |
| `heading.lg` | 48px / 1.15 / 800 | section H2 |
| `heading.md` | 36px / 1.2 / 800 | card / block H3 |
| `heading.sm` | 32px / 1.2 / 800 | sub-block H3 |
| `price.display` | 40px / 1.1 / 800 | price numerals |
| `stat.value` | 40px / 1.1 / 800 | company stat numerals |
| `body.lg` | 18px / 1.6 / 400 | lead paragraphs |
| `body.base` | 16px / 1.6 / 400 | body |
| `body.sm` | 14px / 1.55 / 400 | meta / captions |
| `eyebrow` | 14px / 1.2 / 600 | section eyebrows (no letter-spacing per Figma) |
| `name.title` | 18px / 1.3 / 700 | team member name |
| `logo.wordmark` | 22px / 1 / 800 | navbar/footer logo |
| `footer.colHeading` | 14px / 1.3 / 700 | footer column headings |
| `code.mono` | 14px / 1.6 / 500 (JetBrains Mono / SF Mono) | inline code |

### 2.4 Spacing, radius, grid, layers (Figma values)

| Token | Value |
|---|---|
| `spacing` scale | `4, 8, 12, 14, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 100, 120, 128` (Figma uses these; 8px base preserved plus 14/20/40/56/80/100/120) |
| `radius` | `sm 6 / md 9 / md2 10 / lg 12 / xl 16 / pill 999` (Figma adds 6/9/10) |
| `grid` | 12-col, 1200px max content width, 24px gutters, 1440px canvas |
| `layout` section padding | `56–100px` vertical per Figma (varies by section) |
| `z-index` layers | `base 0 / nav 1100 / dropdown 1200 / modal 1300 / toast 1400` |

### 2.5 Reusable component library inventory (MUI-based; Approach C just-in-time; verified on `/dev/catalog`)

Only components actually used by the 4 pages are built (YAGNI). Inventory:

```
src/components/
  primitives/    Button, IconButton, Link, Badge, Chip, Tag, Tooltip, Divider,
                 Eyebrow, SectionHeading, Container, Section, Grid, Glass(none —
                 Figma has no glass; kept as util only if a future section needs it)
  inputs/        TextField, SegmentedToggle(Monthly/Annual), Checkbox, ThemeToggle
  overlays/      Modal, Dialog, Popover, Menu, DropdownMenu
  navigation/    Navbar(link-based), Footer, Breadcrumbs, Pagination(if used)
  feedback/      Alert, Spinner
  data-display/  Card, IconTile(gradient/solid accent bg), InfoListItem,
                 StatCard(about stats), Avatar, AvatarGroup, Table(none — dropped),
                 Accordion(none — FAQ dropped)
  charts/        (none — dashboard dropped, Recharts not used)
  layout/        SectionDivider(straight/solid per Figma), PageShell(Navbar+Footer wrapper)
  marketing/     FeatureCard(3), PricingCard(3 tiers), TeamCard, TrustedByLogos(6),
                 ContactForm
```

### 2.6 Design-system rules

- All colors/spacing/radius/shadow/typography sourced from theme tokens; light + dark themes via MUI `palette.mode`. No hard-coded hex/px in section code (AC-03).
- Theme toggle persisted to `localStorage` (`nexus-theme` key); defaults to system preference via `prefers-color-scheme`.
- Charts library removed from dependencies (no dashboard).

---

## 3. Page Structure & Section-by-Section Spec

4 routed pages; each page = Navbar at top, Footer at bottom, page content between. Exact copy/avatars from Figma extract.

| Route | Page | Sections (in order) |
|---|---|---|
| `/` | Home | Navbar → Hero → Trusted-by (6 logos) → Features (3 cards) → Footer |
| `/pricing` | Pricing | Navbar → Pricing (3 tiers, segmented toggle, "Popular Choice" badge) → Footer |
| `/about` | About | Navbar → Philosophy ("Built by engineers, for engineers") → Stats row (4 stats) → Team grid → Footer |
| `/contact` | Contact | Navbar → Contact (form: name/email/message + info block) → Footer |
| `/dev/catalog` | Catalog | (dev-only) every reusable component with states — not linked from marketing pages |

### 3.1 Section specs

```
S-01  Navbar (on all 4 pages)
  a) Sticky/fixed top; logo wordmark "Nexus" (left) + 3 plain links (Home/Pricing/About/Contact as
     applicable) + Sign In (ghost) + Get Started (primary) + ThemeToggle (sun/moon icon button).
  b) Active link highlighted per current route (react-router useLocation); aria-current="page".
  c) Light/dark: background swaps bg.primary; border-bottom border.default.
  d) NO mega-menu, NO search, NO notification bell, NO profile dropdown (Figma has none).

S-02  Hero (home)
  a) H1 (64px/ExtraBold), supporting lead copy, 2 CTAs (primary "Get Started" + ghost "Sign In" or
     "Learn more" per Figma).
  b) Text-only — NO dashboard mockup, NO floating glass cards, NO gradient mesh, NO decorative
     shapes (Figma hero is text-only).
  c) Subtle entrance animation (fade/slide-up on mount); disabled when prefers-reduced-motion.

S-03  Trusted-by (home)
  a) 6 logo wordmarks in a single row (static — Figma is static, NO marquee/auto-scroll).
  b) Optional eyebrow "Trusted by" above.

S-04  Features (home)
  a) 3 feature cards: IconTile (accent-tint bg + icon) + title + description.
  b) Hover: subtle lift + shadow; NO click-to-open modal (Figma has none).

S-05  Pricing (/pricing)
  a) 3 tier cards; middle tier highlighted with "Popular Choice" badge + 2px solid accent border
     + elevated shadow.
  b) SegmentedToggle (Monthly/Annual) switches pricing display; per-tier price + feature checklist
     with check icons.
  c) NO MUI Switch (Figma uses segmented control), NO "Save 20%" badge (Figma shows none),
     NO gradient border (Figma uses 2px solid).

S-06  Philosophy (/about)
  a) Eyebrow + H2 + lead paragraph ("Built by engineers, for engineers" + supporting copy).
  b) Optional supporting visual/illustration per Figma.

S-07  Stats row (/about)
  a) 4 company stats in a row: large numeral (40px/800) + label.
  b) Count-up animation on scroll-into-view (IntersectionObserver); disabled when
     prefers-reduced-motion.

S-08  Team grid (/about)
  a) Team member cards: avatar (PNG from src/assets/figma/) + name + role. NO social icon row, NO
     experience badges (Figma has none).

S-09  Contact (/contact)
  a) Form fields: name, email, message (3 fields — NO company field per Figma).
  b) Client-side validation (required, email format); submit shows success Toast + resets form;
     no backend.
  c) Info block: 1 info block (address/email/phone) — NO stylized map, NO 3 office cards (Figma
     has 1 info block, no map).

S-10  Footer (on all 4 pages)
  a) 3 link columns + logo wordmark + legal row. NO social icon row, NO mini newsletter, NO
     language selector (Figma footer is 3 cols + legal only).

S-11  Theme toggle (in Navbar)
  a) Sun/moon icon button; on click toggles light/dark; persists to localStorage; respects
     prefers-color-scheme on first visit.
  b) aria-label="Toggle dark mode"; role="button" or MUI IconButton with aria-pressed.

S-12  /dev/catalog (dev route)
  a) Renders every primitive, input, overlay, navigation, feedback, data-display, marketing
     component with states (default/hover/focus/disabled + light/dark).
  b) Not linked from marketing pages; direct URL only.
```

### 3.2 Cross-cutting behaviors (all pages)

- **Routing**: react-router-dom; active nav link via `useLocation`; smooth-scroll NOT used (multi-page, not anchors).
- **Theme**: light/dark via MUI `ThemeProvider` + `CssVarsProvider` (or `palette.mode`); toggle in navbar; persisted.
- **Hover states**: cards lift (`translateY(-4px)` + shadow), CTAs brighten (accent.hover), icon nudges.
- **Focus states**: 2px accent focus ring on all interactive elements.
- **Reduced motion**: all entrance + count-up animations degrade to instant when `prefers-reduced-motion: reduce`.

### 3.3 Accessibility floor

- WCAG 2.1 AA: body text contrast ≥ 4.5:1 in both light and dark themes (slate-600 #475569 on white = 7.3:1 ✓; slate-400 #94A3B8 on slate-900 = 4.6:1 ✓).
- Full keyboard navigability; visible focus rings; logical tab order per page.
- ARIA: `aria-current="page"` on active nav; `aria-pressed` on theme toggle; `aria-label` on icon-only buttons; form field labels associated.

---

## 4. Functional Requirements (Category A)

```
FR-01  Navbar (4 pages)
  a) Fixed top navbar on all 4 routes: logo wordmark "Nexus" + nav links + Sign In + Get Started + ThemeToggle.
  b) Active nav link highlighted per current route (useLocation); aria-current="page".
  c) Clicking a nav link navigates via react-router (no full page reload).

FR-02  Home page (/)
  a) Renders Hero, Trusted-by (6 logos), Features (3 cards) in order.
  b) Hero CTAs: primary navigates to /pricing (or /contact per Figma); ghost navigates to /about.

FR-03  Trusted-by
  a) Renders 6 logo wordmarks in a static row. No marquee.

FR-04  Features
  a) Renders 3 feature cards: IconTile + title + description.
  b) Hover lift; no modal.

FR-05  Pricing page (/pricing)
  a) Renders 3 tier cards; middle highlighted ("Popular Choice" badge + 2px solid accent border + shadow).
  b) SegmentedToggle (Monthly/Annual) switches displayed prices; feature checklist per tier with check icons.

FR-06  About page (/about)
  a) Renders Philosophy block + Stats row (4 stats) + Team grid.

FR-07  Stats row
  a) 4 stats count up 0→target on scroll-into-view (IntersectionObserver); static when reduced-motion.

FR-08  Team grid
  a) Team cards: avatar + name + role (PNG avatars from src/assets/figma/). No socials/badges.

FR-09  Contact page (/contact)
  a) Form: name, email, message; client-side validation (required, email format).
  b) Submit shows success Toast + resets form; no backend.
  c) Info block with contact details; no map.

FR-10  Footer (4 pages)
  a) 3 link columns + logo + legal row. No socials/newsletter/language selector.

FR-11  Theme toggle + dark mode
  a) Navbar ThemeToggle button toggles light/dark MUI theme.
  b) Choice persisted to localStorage("nexus-theme"); first visit respects prefers-color-scheme.
  c) All sections render correctly in both themes.

FR-12  Catalog (/dev/catalog)
  a) Renders every component from §2.5 inventory with states (default/hover/focus/disabled) in both light + dark.
  b) Not linked from marketing pages.
```

---

## 5. Non-Functional Requirements (Category B)

```
NFR-01  Performance
  a) First Contentful Paint <= 1.5s on a fast connection at 1440px (Lighthouse desktop).
  b) No layout shift (CLS < 0.05): reserve explicit height for hero text block, team avatars, logos.
  c) Below-the-fold images lazy-loaded; team PNG avatars optimized.

NFR-02  Responsiveness (desktop-primary)
  a) Pixel-perfect at 1440px; content max-width 1200px centered.
  b) Graceful reflow below 1440px (no horizontal scroll); no dedicated tablet/mobile breakpoints in scope.

NFR-03  Accessibility
  a) WCAG 2.1 AA in BOTH light and dark themes: body text >= 4.5:1; large text >= 3:1; interactive >= 4.5:1.
  b) Full keyboard navigability per page; visible 2px accent focus rings; logical tab order.
  c) prefers-reduced-motion: all non-essential animation (hero entrance, stat count-up) degrades to instant.
  d) ARIA on theme toggle (aria-pressed), active nav (aria-current), icon buttons (aria-label), form labels.

NFR-04  Design System Consistency
  a) All colors/spacing/radius/shadow/typography from theme tokens (no hard-coded values in section code).
  b) Every repeated UI pattern exists as a library component (verified on /dev/catalog).

NFR-05  Type Safety
  a) TypeScript strict mode; no `any` in component props or mock data; all mock data typed.

NFR-06  Build & Tooling
  a) Vite dev + build (npm run dev, npm run build); tsc --noEmit passes.
  b) ESLint + Prettier configured; npm run lint clean.
  c) No console errors/warnings in dev for all 4 pages + catalog, in both themes.

NFR-07  Motion & Polish
  a) Hero entrance + stat count-up staggered and smooth; hover/focus/active states on every interactive element.
  b) Subtle shadows, rounded corners, accent-tint icon tiles per design system (§2).
```

---

## 6. Acceptance Criteria (Category C — definition of done)

```
AC-01  All 4 routes render correctly: /, /pricing, /about, /contact — each with Navbar + content + Footer, no empty/missing sections.
AC-02  /dev/catalog renders every component from §2.5 inventory with states, in BOTH light + dark.
AC-03  All theme tokens defined for light + dark; grep for hard-coded hex/px outside theme returns 0 hits.
AC-04  Lighthouse (desktop, 1440px) >= 90 on Performance/Accessibility/Best Practices/SEO, on / and /pricing.
AC-05  Keyboard-only user can: navigate between pages via nav links, toggle theme, switch pricing period, fill + submit contact form.
AC-06  Theme toggle: light↔dark persists across page navigation and reload; first visit honors prefers-color-scheme.
AC-07  prefers-reduced-motion: hero entrance + stat count-up visually verified static.
AC-08  Figma diff: every section/component in figma-extract.md implemented; every resolved diff item reflected in this spec.
AC-09  No backend, no API calls, no network errors (all data local mock).
AC-10  1440px screenshot review: pixel alignment to Figma verified across all 4 pages in both themes.
AC-11  Build: npm run build produces dist/ no errors; tsc --noEmit clean; npm run lint clean.
```

---

## 7. Mock-Data Strategy (frontend-only, no backend)

All data in `src/data/`, typed via `export interface`, no `any`, realistic but clearly fictional. Team avatars are the 4 PNGs exported from Figma (`src/assets/figma/`); other logos are placeholder SVG wordmarks (Figma trusted-by logos reuse one generic `atom` SVG — keep as placeholders or source real brand SVGs later; recorded as a Figma asset gap, not a blocker).

```
src/data/
  nav.ts        nav links, logo text, sign-in/get-started labels
  hero.ts       H1 copy, lead copy, CTAs
  trustedBy.ts  6 logo wordmarks (name, svg)
  features.ts   3 features (icon, title, description)
  pricing.ts    3 tiers x (monthly, annual) price, features[], popular flag, badge text "Popular Choice"
  about.ts      philosophy copy (eyebrow, H2, lead), 4 stats (value, label)
  team.ts       team members (name, role, avatar filename) — 4 from Figma
  contact.ts    info block (address, email, phone)
  footer.ts     3 link columns + legal links + logo text
  theme.ts      theme config / localStorage key
```

---

## 8. Build & Tooling (fixed decisions)

- **Framework/tooling**: Vite + React 18 + TypeScript (`strict: true`).
- **UI**: MUI v6 + Emotion (MUI's built-in styling system; no custom CSS framework). Light + dark via `palette.mode`.
- **Routing**: `react-router-dom` — routes `/`, `/pricing`, `/about`, `/contact`, `/dev/catalog`. PageShell wrapper renders Navbar + Footer.
- **Charts**: none (dashboard dropped). Recharts NOT in dependencies.
- **Lint/format**: ESLint + Prettier; `npm run lint` clean.
- **Branch**: `feature/frontend/nexus-showcase` (per-Issue sub-branches as needed, e.g. `feature/frontend/design-system-primitives`, `feature/frontend/home-page`).
- **Commits**: pushed, no silent skips (user preference).

```
Project file tree (target)
figmaToCode2/
  src/
    theme/        tokens.ts, palette.ts (light+dark), typography.ts, shadows.ts, ThemeProvider.tsx
    components/   (see §2.5 inventory)
    data/         (see §7 mock data)
    pages/        HomePage, PricingPage, AboutPage, ContactPage, CatalogPage
    layout/       PageShell.tsx (Navbar + Footer wrapper)
    App.tsx (routes), main.tsx
    assets/figma/ (15 exported Figma assets: 4 PNG avatars + 11 SVG icons)
  specs/2026-08-11-saas-website/
    requirement.md   (this file, revised)
    figma-extract.md (figma-design-agent output)
    tasks.md         (pm-agent next step)
    design.md        (architect-agent output, optional)
  index.html, vite.config.ts, tsconfig.json, .eslintrc, .prettierrc
```

---

## 9. Figma-to-Code Workflow & Hand-off Plan

### 9.1 E2E flow

```
+--------------------------+   raw req + Figma URL + node-id
| User                     |--------------+
+--------------------------+              |
                                          v
                              +-------------------------+
                              | pm-agent (entry point)  |
                              | 1. brainstorm (done)    |
                              | 2. write requirement.md |
                              | 3. hand off to figma-da |
                              +-----------+-------------+
                                          | requirement.md path
                                          | + Figma URL + node-id
                                          v
                              +-------------------------+
                              | figma-design-agent      |   [DONE 19:28:03]
                              | - figma.get_figma_data  |   extract written;
                              | - figma.download_figma_ |   15 assets exported;
                              |   images                 |   diff produced
                              | - write figma-extract.md|
                              | - diff vs requirement.md|
                              +-----------+-------------+
                                          | figma-extract.md + diff
                              +-----------+-------------+
                              | User confirms each diff |   [DONE]
                              | category (Figma wins +  |   direction: Figma wins;
                              | keep extras)            |   keep theme-toggle+dark,
                              +-----------+-------------+    keep About section
                                          |
                              +-----------+-------------+
                              | pm-agent (HERE)         |
                              | - update requirement.md |   <- this revision
                              | - create tasks.md       |   <- next
                              | - build Epic->Issue->   |   <- next
                              |    Task in Azure DevOps |
                              +-----------+-------------+
                                          | dispatch Tasks (leaf)
                                          v
                              +-------------------------+
                              | frontend-agent(s)       |
                              | - implement per tasks.md|
                              | - Approach C: foundation |
                              |   + JIT extraction      |
                              +-------------------------+
                                          |
                                          v
                              +-------------------------+
                              | tester-agent (Playwright)|
                              | code-reviewer-agent     |
                              | (loop <= 3x per fail)   |
                              +-------------------------+
```

### 9.2 Routing labels (on Tasks)

`agent:frontend` (design-system primitives), `agent:frontend` (page sections + catalog), `agent:tester` (Playwright E2E + visual at 1440px), `agent:code-reviewer` (PR review), `agent:devops` (CI/build). No `agent:backend` (frontend-only).

### 9.3 Remaining hand-off steps

| Step | pm-agent action | Status |
|---|---|---|
| 1 | Write `requirement.md` | done |
| 2 | Self-review `requirement.md` | done |
| 3 | User reviews `requirement.md` | done |
| 4 | Hand off to `figma-design-agent` (extract + diff) | done (19:28:03) |
| 5 | Present diff categories to user | done (Figma wins + keep extras) |
| 6 | Update `requirement.md` per confirmed diffs | done (this revision) |
| 7 | Create `tasks.md` from `figma-extract.md` + resolved diff | **next** |
| 8 | Build Epic → Issue → Task hierarchy in Azure DevOps (`az devops login` verified first) | pending |
| 9 | Dispatch leaf Tasks to agents per routing labels | pending |
| 10 | Loop: `tester-agent` + `code-reviewer-agent` (≤3× per fail point) | pending |
| 11 | Update `README.md` on completion | pending |

---

## 10. Decisions Log

| # | Decision | Choice | Rationale |
|---|---|---|---|
| D1 | Design source | Figma-to-Code (URL + node-id provided) | Repo name + Figma MCP available |
| D2 | Information architecture | **4-page routed site** (`/`, `/pricing`, `/about`, `/contact`) | Figma wins — diff showed 4 separate pages; user confirmed |
| D3 | Tech stack | Vite + React 18 + TS + MUI v6 + Emotion | Frontend-only; MUI's built-in styling per user preference |
| D4 | Canvas/responsive | **1440px desktop-primary** | Figma wins — canvas is 1440px; user confirmed |
| D5 | Build approach | Approach C — Foundation + JIT extraction | Visible progress + genuine reusable library |
| D6 | Chart library | **None — Recharts dropped** | Dashboard dropped (absent from Figma); user confirmed Figma wins |
| D7 | Dark mode | **IN** — full light + dark themes + navbar theme toggle | Figma has dark variants + theme toggle; user confirmed keep extras |
| D8 | Brand | Nexus | Figma file name + all logo text |
| D9 | Branch naming | `feature/frontend/nexus-showcase` | User slash-separated pattern |
| D10 | Commits | Pushed, no silent skips | User preference |
| D11 | Diff direction | **Figma wins** (build what's designed; drop 8 absent spec sections) | User chose Figma-wins over spec-wins/hybrid |
| D12 | Figma-only extras | **Keep both** — theme toggle + dark mode, AND About/Philosophy section | User chose "keep both extras" |
| D13 | Pricing toggle | **Segmented** Monthly/Annual (not MUI Switch), "Popular Choice" badge, 2px solid border | Figma wins |
| D14 | Tokens | Figma slate scale + `#3B82F6` accent, ExtraBold 800 type | Figma wins |
| D15 | Trusted-by | 6 static logos (no marquee) | Figma wins |
| D16 | Features | 3 cards, no modal | Figma wins |
| D17 | Team/Contact/Footer | simple (no socials/badges, 3 form fields, 3 footer cols) | Figma wins |

---

## 11. Open Items

None. All decisions locked via the confirmed Figma diff. The next step is creating `tasks.md` (§9.3 step 7) and building the Azure DevOps Epic → Issue → Task hierarchy (step 8).

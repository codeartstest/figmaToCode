# Nexus — Enterprise SaaS Website (Requirement Spec)

- **Project**: Nexus — enterprise-grade SaaS marketing + product dashboard showcase
- **Spec date**: 2026-08-11
- **Spec owner**: pm-agent
- **Build approach**: Approach C — Foundation + Just-in-Time component extraction
- **Source of visual truth**: Figma-to-Code flow (see §9)
- **Status**: Approved by user (design sections 1–5); ready for figma-design-agent hand-off

---

## 1. Project Overview & Scope

```
+---------------------------------------------------------------+
| Project:  Nexus — enterprise SaaS marketing + dashboard show  |
| Type:     Frontend-only single-page application (SPA)        |
| Target:   1920px desktop, pixel-perfect (primary)            |
| Stack:    Vite + React 18 + TypeScript + MUI v6 + Emotion     |
| Charts:   Recharts (restyled to theme tokens)                |
| Backend:  None. All data is realistic typed mock data.        |
| Flow:     Figma-to-Code (requirement.md -> figma extract/diff |
|           -> tasks.md -> Azure DevOps hierarchy -> dev agents) |
+---------------------------------------------------------------+
```

### 1.1 In scope

- One long-scroll route `/` stacking 16 sections (sticky nav → hero → trusted-by+stats → features → product dashboard → workflow → services → integrations → pricing → testimonials → blog → FAQ → team → contact → newsletter CTA → footer).
- A reusable MUI-based component library (Approach C, just-in-time extraction) verified on a `/dev/catalog` route.
- Working frontend-only micro-interactions: sticky nav with multi-level mega-menu + search + notifications + profile dropdown, pricing monthly/yearly toggle, FAQ accordion, tab switching, scroll-spy nav, hover/focus/active states, skeleton loaders.
- Realistic typed mock data for the dashboard (KPIs, charts, tables, activity, calendar, notifications, user management).

### 1.2 Out of scope

- No backend, no API, no auth, no persistence, no network calls.
- No dedicated mobile/tablet breakpoints (graceful reflow at 1440/1280 only).
- No real routing beyond `/` and `/dev/catalog` (plus in-page anchor navigation).
- No i18n runtime; single language (English). The footer language selector is visual only.
- No dark mode. Token table is structured so dark mode can be added later without rework, but it is not a deliverable.

### 1.3 Brand

- **Brand name**: Nexus (from Figma file name; Figma extraction may confirm or override).
- **Aesthetic direction**: minimal, sophisticated, Apple/Stripe/Linear/Vercel-inspired; deep navy + white + light gray + vibrant electric-blue accent; Inter/Geist/SF Pro Display typography; 56–72px bold hero typography; generous whitespace; rounded 12–20px corners; soft shadows; subtle glassmorphism, gradients, gradient meshes, abstract 3D elements; premium iconography, floating cards, curved dividers; accessibility-conscious contrast; polished micro-interaction states.

### 1.4 Figma source (for §9 hand-off)

- **URL**: `https://www.figma.com/design/T2MG2oOFS532DpKLXcP8gX/Nexus?node-id=0-1&m=dev&t=6YTKdKQzr9KjMGYR-1`
- **File key**: `T2MG2oOFS532DpKLXcP8gX`
- **node-id**: `0-1` (API form `0:1`)

---

## 2. Visual Design System (tokens + library)

Concrete default token values below. The Figma extraction (§9) may override exact hex/asset values; any override is recorded as a diff and confirmed by the user before implementation. Defaults are locked so there are no undefined values.

### 2.1 Color tokens

| Token | Default value | Usage |
|---|---|---|
| `bg.primary` | `#FFFFFF` | surface/base |
| `bg.subtle` | `#F7F8FA` | light-gray panels |
| `bg.elevated` | `rgba(255,255,255,0.72)` | glass surface |
| `ink.strong` | `#0B1222` | deep navy text / hero copy |
| `ink.base` | `#1B2330` | body text |
| `ink.muted` | `#5A6477` | secondary text |
| `accent.primary` | `#2D6BFF` | electric-blue accent (CTA / hover / focus ring) |
| `accent.gradient` | `linear-gradient(135deg, #0B1222 0%, #2D6BFF 100%)` | gradient meshes / hero / divider |
| `border.default` | `rgba(11,18,34,0.08)` | card + divider borders |
| `shadow.soft` | `0 1px 2px rgba(11,18,34,0.04), 0 8px 24px rgba(11,18,34,0.06)` | card / floating surfaces |
| `status.success` | `#12B886` | positive deltas / success |
| `status.warning` | `#F59E0B` | warnings |
| `status.danger` | `#FA5252` | errors / negative deltas |

### 2.2 Typography (Inter primary; Geist / SF Pro Display fallback)

| Token | Size / Line / Weight | Usage |
|---|---|---|
| `hero.display` | 72px / 1.05 / 700 / -0.03em | hero H1 |
| `heading.xl` | 56px / 1.10 / 700 | section H2 |
| `heading.lg` | 40px / 1.15 / 600 | sub-section H2 |
| `heading.md` | 28px / 1.20 / 600 | card / block H3 |
| `body.lg` | 18px / 1.60 / 400 | lead paragraphs |
| `body.base` | 16px / 1.60 / 400 | body |
| `body.sm` | 14px / 1.55 / 400 | meta / captions |
| `eyebrow` | 12px / 1.20 / 600 / uppercase / 0.08em tracking | section eyebrows |
| `code.mono` | 14px / 1.60 / 500 (JetBrains Mono / SF Mono) | inline code / metrics |

### 2.3 Spacing, radius, grid, layers

| Token | Value |
|---|---|
| `spacing` scale | `4, 8, 12, 16, 24, 32, 48, 64, 96, 128` (8px base) |
| `radius` | `sm 8 / md 12 / lg 16 / xl 20 / pill 999` |
| `grid` | 12-col, 1280px max content width, 24px gutters, 1920px canvas |
| `layout` section padding | `96–128px` vertical, generous whitespace |
| `z-index` layers | `base 0 / nav 1100 / dropdown 1200 / modal 1300 / toast 1400` |

### 2.4 Reusable component library inventory (MUI-based; Approach C just-in-time; verified on `/dev/catalog`)

```
src/components/
  primitives/    Button, IconButton, Link, Badge, Chip, Tag, Tooltip, Divider,
                 Eyebrow, SectionHeading, Container, Section, Grid
  inputs/        TextField, Select, Dropdown, SearchInput, Toggle(Switch),
                 Checkbox, RadioGroup, Slider
  overlays/      Modal, Dialog, Popover, Menu, Toast/Snackbar, DropdownMenu
  navigation/    Breadcrumbs, Pagination, Tabs, Stepper
  feedback/      Alert, Progress(Linear/Circular), Skeleton, Spinner
  data-display/  Card, StatCard, Avatar, AvatarGroup, Table, BadgeList,
                 Timeline, Accordion, EmptyState
  charts/        (Recharts wrappers) LineChart, AreaChart, BarChart,
                 DonutChart, Sparkline, GaugeKPI, Heatmap(calendar)
  layout/        Navbar, Footer, HeroShell, SectionDivider(curved)
  marketing/     FeatureCard, ServiceCard, PricingCard, TestimonialCard,
                 IntegrationLogo, BlogCard, TeamCard, TrustedByMarquee,
                 NewsletterCTA, FAQAccordion
```

### 2.5 Design-system rules

- All colors, spacing, radius, shadow, typography sourced from theme tokens. No hard-coded hex/px values inside section code (acceptance criterion AC-03).
- Glassmorphism provided as a reusable `Glass` wrapper / sx-utility: `backdrop-filter: blur(12px) saturate(140%)` + semi-transparent bg + 1px inner border.
- Charts use Recharts, restyled to consume the theme tokens (no default Recharts palette in the UI).
- Curved section dividers are SVG `SectionDivider` components, not raster images.

---

## 3. Page Structure & Section-by-Section Spec

Single route `/`; sections stack top-to-bottom. Exact copy/logos/avatars finalized from the Figma diff. The dashboard is an in-page showcase section, not a separate route.

| # | Section | Key modules | Scope notes |
|---|---|---|---|
| 1 | Sticky Navbar | logo \| multi-level mega-menu \| search \| notification bell \| profile dropdown \| "Get started" CTA | Glass; shrinks on scroll (>24px); mega-menu flyout with >200ms hover-intent; working search input + dropdown of 5 results; notification popover (5 items + unread badge); profile menu (4 items). Click smooth-scrolls to section `#id`; active section highlighted via scroll-spy. |
| 2 | Hero | bold 56–72px H1 \| supporting copy \| 2 CTAs (primary + ghost) \| dashboard mockup \| 2–3 floating glass cards \| gradients \| decorative shapes | Gradient mesh background; animated illustration; mockup tilted 3D; primary CTA → Pricing; ghost CTA → Features; floating cards subtle float keyframes (disabled when `prefers-reduced-motion`). |
| 3 | Trusted-by + Stats | logo marquee (8–12 logos) \| 4 KPI stats | Auto-scroll marquee, pauses on hover; KPIs count up 0→target on scroll-into-view; social-proof badge. |
| 4 | Features | eyebrow \| H2 \| 6–12 interactive premium cards | Icon + title + desc; hover lift + icon nudge; 3-col at 1920 / 2-col at 1280; click opens detail Modal with extended copy + illustration. |
| 5 | Product Dashboard | KPI row(4) \| line/area chart \| bar chart \| data table \| donut/gauge \| activity feed \| calendar heatmap \| notifications panel \| user-mgmt table | Densest section; Tabs switch view (Overview / Revenue / Activity); each tab shows Skeleton ~400ms then content; calendar heatmap 30–90 days; users table 8 rows [avatar+name, role chip, status chip, last-active, actions menu]; activity feed 6–8 rows; notifications panel 5 items. |
| 6 | Workflow / Process | timeline \| connectors \| animated flow (4–6 steps) | Numbered steps; gradient connector line; steps reveal sequentially on scroll; connector fills as steps enter viewport. |
| 7 | Services | eyebrow \| H2 \| 6–9 premium cards w/ gradient icons + CTAs | Gradient icon tile + title + desc + "Learn more" link; hover lift; link hover underline. |
| 8 | Integrations | 30+ logos grid \| connection diagram \| API visualization | Grid + marquee of 30+ logos; SVG connection diagram (central hub → 6–8 satellites, animated dashed paths); animated API request/response cycle (3–4 frames loop). |
| 9 | Pricing | monthly/yearly toggle \| 3 tiers \| feature comparison \| highlighted popular plan | MUI Switch re-prices all tiers instantly; yearly shows "Save 20%" badge; middle tier highlighted (gradient border + "Most popular" badge + elevated shadow); per-tier feature checklist with check icons (disabled = muted dash). |
| 10 | Testimonials | 3–6 cards: profile, rating, company logo, measurable result | Star rating; company logo; quote; author (avatar+name+role); result metric chip (e.g. "+38% conversion"). |
| 11 | Blog / News | featured article + 3–6 cards \| categories \| authors \| reading time | Featured large card + grid; category chips; author avatar+name; reading-time badge. |
| 12 | FAQ | searchable, categorized accordion | Live search (case-insensitive substring on Q+A); category tabs filter set; smooth expand/collapse; one-open-per-category (configurable); keyboard ArrowUp/Down + Enter/Space; `aria-expanded`. |
| 13 | Team | 4–8 profiles \| social links \| experience badges | Avatar + name + role + social icon row + 3–5 experience/skill badges. |
| 14 | Contact | form (name/email/company/message) \| stylized map \| office info | Client-side validation (required, email format, min lengths); submit shows success Toast + resets; no backend; abstract static SVG map; 3 office cards (address/phone/email/hours). |
| 15 | Newsletter CTA | large gradient panel \| email input \| subscribe | Full-bleed gradient; glass panel; email input + subscribe; success state replaces form on submit. |
| 16 | Footer | multi-col sitemap \| social links \| newsletter \| legal links \| language selector | 4–5 column sitemap; social icon row; mini newsletter; legal links; visual language selector (no runtime i18n). |
| — | `/dev/catalog` (dev route) | rendered catalog of every reusable component | Not linked from marketing page; reachable only by direct URL; for design-system verification + agent regression checks; each component shown with representative props/states (default/hover/focus/disabled/loading). |

### 3.1 Cross-cutting behaviors (all sections)

- **Scroll reveal**: `IntersectionObserver`-based fade/slide-up, staggered per element, respects `prefers-reduced-motion`.
- **Anchor nav**: mega-menu item click smooth-scrolls to the matching section `#id`; active section highlighted via scroll-spy (`aria-current`).
- **Hover states**: cards lift (`translateY(-4px)` + soft shadow), CTAs brighten, icons nudge.
- **Focus states**: all interactive elements show a visible 2px accent focus ring.
- **Loading states**: dashboard tabs show MUI `Skeleton` for ~400ms before content (simulated latency) to demonstrate skeletons.
- **Reduced motion**: all animations degrade to instant when `prefers-reduced-motion: reduce`.

### 3.2 Accessibility floor

- WCAG 2.1 AA: body text contrast ≥ 4.5:1; large text ≥ 3:1; interactive ≥ 4.5:1. Nav over glass requires a subtle scrim to hit 4.5:1.
- Full keyboard navigability: tab order top-to-bottom; mega-menu Esc-to-close; accordion ArrowUp/Down; pricing toggle acts as a `Switch` role.
- ARIA: `aria-current` on active nav; `aria-expanded` on menus/accordions; `aria-label` on icon-only buttons; `role` + `aria-selected` on tabs.

---

## 4. Functional Requirements (Category A)

```
FR-01  Sticky Navbar
  a) Navbar stays fixed on scroll; shrinks (height + logo) after 24px scroll.
  b) Mega-menu opens on hover (desktop) with >200ms hover-intent delay; closes on Esc or click-away.
  c) Search input opens a dropdown with 5 mock results + "See all results" row; filters as the user types.
  d) Notification bell opens a popover listing 5 mock notifications grouped by type; unread badge count.
  e) Profile dropdown shows avatar, name, role, and 4 menu items; opens on click, closes on Esc/click-away.
  f) Clicking any menu item smooth-scrolls to the target section #id; active section highlighted via scroll-spy.

FR-02  Hero
  a) Renders H1 (56–72px), supporting copy, 2 CTAs (primary + ghost), dashboard mockup, 2–3 floating glass cards, gradient mesh + decorative shapes.
  b) Primary CTA smooth-scrolls to Pricing; ghost CTA smooth-scrolls to Features.
  c) Floating cards animate (subtle float keyframes); disabled when prefers-reduced-motion.

FR-03  Trusted-by + Stats
  a) Logo marquee auto-scrolls; pauses on hover; 8–12 logos.
  b) 4 KPI stats count up from 0 to target on scroll-into-view (IntersectionObserver).

FR-04  Features
  a) Renders 6–12 feature cards in a responsive grid (3-col at 1920, 2-col at 1280).
  b) Card hover: lift + shadow + icon nudge.
  c) Card click opens a detail Modal with extended copy + illustration.

FR-05  Product Dashboard
  a) Top KPI row: 4 stat cards with value, delta, sparkline, trend chip.
  b) Tabs switch dashboard view (Overview / Revenue / Activity); each shows Skeleton ~400ms then content.
  c) Line/Area chart (revenue, 12 points), Bar chart (weekly), Donut/Gauge (conversion), Calendar heatmap (activity).
  d) Data table: 8 rows, columns [user avatar+name, role chip, status chip, last-active, actions menu].
  e) Activity feed: 6–8 timestamped rows; Notifications panel: 5 items.

FR-06  Workflow
  a) Renders 4–6 numbered steps as a timeline with gradient connector line.
  b) Steps reveal sequentially on scroll (staggered); connector fills as steps enter viewport.

FR-07  Services
  a) Renders 6–9 service cards: gradient icon tile, title, desc, "Learn more" link.
  b) Hover lift; link hover underline.

FR-08  Integrations
  a) Renders 30+ integration logos in a grid + marquee.
  b) SVG connection diagram: central hub node connected to 6–8 satellite logos with animated dashed paths.
  c) API visualization: animated request/response cycle (3–4 frames loop).

FR-09  Pricing
  a) Monthly/Yearly toggle (MUI Switch) re-prices all 3 tiers instantly; yearly shows "Save 20%" badge.
  b) Middle tier highlighted: gradient border + "Most popular" badge + elevated shadow.
  c) Feature comparison: per-tier checklist with check icons; disabled features show muted dash.

FR-10  Testimonials
  a) Renders 3–6 cards: star rating, company logo, quote, author (avatar + name + role), result metric chip.

FR-11  Blog / News
  a) One featured large card + 3–6 grid cards; category chips; author avatar+name; reading-time badge.

FR-12  FAQ
  a) Live search filters questions by query (case-insensitive substring on question + answer).
  b) Category tabs filter the question set.
  c) Accordion: smooth expand/collapse, one open per category (configurable), keyboard ArrowUp/Down + Enter/Space.

FR-13  Team
  a) Renders 4–8 profile cards: avatar, name, role, social icon row, 3–5 experience/skill badges.

FR-14  Contact
  a) Form fields: name, email, company, message; client-side validation (required, email format, min lengths).
  b) Submit shows success Toast + resets form; no backend call.
  c) Stylized abstract map (static SVG) + 3 office cards (address/phone/email/hours).

FR-15  Newsletter CTA
  a) Email input + Subscribe; validates email; success state replaces form on submit.

FR-16  Footer
  a) 4–5 column sitemap; social icon row; mini newsletter; legal links row; visual language selector (decorative).

FR-17  Catalog (/dev/catalog)
  a) Renders every primitive, input, overlay, navigation, feedback, data-display, chart, and marketing component with representative props/states (default/hover/focus/disabled/loading).
  b) Not linked from the marketing page; reachable only by direct URL.
```

---

## 5. Non-Functional Requirements (Category B)

```
NFR-01  Performance
  a) First Contentful Paint <= 1.5s on a fast connection at 1920px (Lighthouse desktop).
  b) No layout shift (CLS < 0.05): reserve explicit height for charts, mockups, logos.
  c) Images/logos lazy-loaded where below the fold; hero assets prioritized.

NFR-02  Responsiveness (desktop-primary)
  a) Pixel-perfect at 1920px; content max-width 1280px centered.
  b) Graceful reflow at 1440px and 1280px (grid columns reduce, no horizontal scroll).
  c) No dedicated tablet/mobile breakpoints in scope.

NFR-03  Accessibility
  a) WCAG 2.1 AA: body text contrast >= 4.5:1; large text >= 3:1; interactive >= 4.5:1.
  b) Full keyboard navigability; visible 2px accent focus rings; logical tab order.
  c) prefers-reduced-motion: all non-essential animation degrades to instant.
  d) ARIA on all interactive custom widgets (menu, accordion, tabs, switch, dialog).

NFR-04  Design System Consistency
  a) All colors/spacing/radius/shadow/typography sourced from theme tokens (no hard-coded values in section code).
  b) Every repeated UI pattern exists as a library component (verified on /dev/catalog).

NFR-05  Type Safety
  a) TypeScript strict mode; no `any` in component props or mock data; all mock data typed.

NFR-06  Build & Tooling
  a) Vite dev + build (npm run dev, npm run build); tsc --noEmit passes.
  b) ESLint + Prettier configured; npm run lint clean.
  c) No console errors/warnings in dev for the home + catalog routes.

NFR-07  Motion & Polish
  a) Scroll reveals staggered and smooth; hover/focus/active states on every interactive element.
  b) Glassmorphism, gradient meshes, soft shadows, rounded 12–20px corners per design system.
```

---

## 6. Acceptance Criteria (Category C — definition of done)

```
AC-01  Home route (/) renders all 16 sections in order with no missing/empty placeholders.
AC-02  /dev/catalog renders every component from the library inventory (§2.4) with states.
AC-03  All theme tokens defined; grep for hard-coded hex/px outside theme returns 0 hits.
AC-04  Lighthouse (desktop) >= 90 on Performance/Accessibility/Best Practices/SEO.
AC-05  Keyboard-only user can: open mega-menu, search, scroll-spy nav, toggle pricing, expand FAQ, open+close modals/dropdowns, submit forms.
AC-06  prefers-reduced-motion: visually verified — count-up, marquee, scroll reveals, floating cards all static.
AC-07  Build: npm run build produces dist/ with no errors; tsc --noEmit clean; npm run lint clean.
AC-08  Figma diff: every component in figma-extract.md is implemented; every mismatch from the diff is resolved (spec updated or component adjusted).
AC-09  No backend, no API calls, no network errors in the Network tab (all data is local mock).
AC-10  1920px screenshot review: pixel alignment to the 8px grid + 12-col grid verified across all sections.
```

---

## 7. Mock-Data Strategy (frontend-only, no backend)

All data lives in `src/data/`, typed via `export interface`, no `any`, realistic but clearly fictional (no real company data). Logos default to placeholder SVG wordmarks/abstract marks; `figma.download_figma_images` may override with real exported assets (recorded as a Figma diff item).

```
src/data/
  nav.ts            mega-menu tree, search index, notifications, profile menu
  hero.ts           copy, CTAs, floating-card content
  trustedBy.ts      logo list + KPI stats (value, label, suffix)
  features.ts       6–12 features (icon, title, desc, detail body, illustration)
  dashboard.ts      KPIs, chart series (12 pts), bar data, donut slices,
                    calendar heatmap (30–90 days), activity feed, notifications,
                    users table (8 rows: name, role, status, lastActive)
  workflow.ts       4–6 steps (number, title, desc, icon)
  services.ts       6–9 services (icon, title, desc)
  integrations.ts   30+ logos (name, svg/png), connection-diagram nodes/edges
  pricing.ts        3 tiers x (monthly, yearly) price, features[], popular flag
  testimonials.ts   3–6 (rating, companyLogo, quote, author, resultMetric)
  blog.ts           featured + 6 cards (title, excerpt, category, author, readMins, date)
  faq.ts            categories[] + questions[] (category, question, answer)
  team.ts           4–8 (name, role, avatar, socials[], badges[])
  contact.ts        offices[] (city, address, phone, email, hours)
  footer.ts         sitemap columns, socials, legal, languages[]
```

---

## 8. Build & Tooling (fixed decisions)

- **Framework/tooling**: Vite + React 18 + TypeScript (`strict: true`).
- **UI**: MUI v6 + Emotion (MUI's built-in styling system; no custom CSS framework).
- **Charts**: Recharts (restyled to theme tokens). Non-negotiable default unless a Figma diff or user request overrides.
- **Routing**: minimal — `/` (marketing) and `/dev/catalog` (catalog). In-page anchor smooth-scroll.
- **Lint/format**: ESLint + Prettier; `npm run lint` must be clean.
- **Branch**: `feature/frontend/nexus-showcase` (with per-Issue sub-branches as needed, e.g. `feature/frontend/design-system-primitives`, `feature/frontend/dashboard-section`).
- **Commits**: pushed (no silent skips), per user preference.

```
Project file tree (target)
figmaToCode2/
  src/
    theme/        tokens.ts, palette.ts, typography.ts, shadows.ts, Glass.tsx
    components/   (see §2.4 inventory)
    data/         (see §7 mock data)
    sections/     Navbar, Hero, TrustedBy, Features, Dashboard, Workflow,
                  Services, Integrations, Pricing, Testimonials, Blog, Faq,
                  Team, Contact, NewsletterCTA, Footer
    pages/        HomePage.tsx, CatalogPage.tsx
    App.tsx, main.tsx
  specs/2026-08-11-saas-website/requirement.md  (this file)
  specs/2026-08-11-saas-website/figma-extract.md  (figma-design-agent output)
  specs/2026-08-11-saas-website/tasks.md        (pm-agent output after diff)
  specs/2026-08-11-saas-website/design.md        (architect-agent output, optional)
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
                              | figma-design-agent      |
                              | - figma.get_figma_data  |
                              | - figma.download_figma_  |
                              |   images                 |
                              | - write figma-extract.md |
                              | - diff vs requirement.md |
                              |   (Missing in spec /     |
                              |    Missing in Figma /    |
                              |    Mismatch / Outdated)  |
                              +-----------+-------------+
                                          | figma-extract.md + diff
                              +-----------+-------------+
                              | User confirms each diff |
                              | category                 |
                              +-----------+-------------+
                                          |
                              +-----------+-------------+
                              | pm-agent                 |
                              | - update requirement.md |
                              | - create tasks.md       |
                              |   (from extract + diff) |
                              | - build Epic->Issue->   |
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

`agent:frontend` (page sections + catalog), `agent:frontend` (design-system primitives), `agent:tester` (Playwright E2E + visual), `agent:code-reviewer` (PR review), `agent:devops` (CI/build). No `agent:backend` (frontend-only project).

### 9.3 Hand-off steps

| Step | pm-agent action | Needs from user |
|---|---|---|
| 1 | Write `requirement.md` → `specs/2026-08-11-saas-website/` | done after S5 approval |
| 2 | Self-review `requirement.md` (placeholders/consistency/scope/ambiguity) + fix inline | — |
| 3 | Ask user to review `requirement.md` | approval |
| 4 | Hand off to `figma-design-agent` with: `requirement.md` path + Figma URL + node-id; instruction to extract via `figma.get_figma_data` + `figma.download_figma_images`, write `figma-extract.md`, diff vs `requirement.md`, return diff categories | Figma URL + node-id (provided) |
| 5 | Present diff categories (Missing in spec / Missing in Figma / Mismatch / Outdated) to user | confirmation per category |
| 6 | Update `requirement.md` per confirmed diffs | — |
| 7 | Create `tasks.md` from `figma-extract.md` + resolved diff | — |
| 8 | Build Epic → Issue → Task hierarchy in Azure DevOps (`az devops login` verified first) | `AZURE_DEVOPS_EXT_PAT` |
| 9 | Dispatch leaf Tasks to agents per routing labels | — |
| 10 | Loop: `tester-agent` + `code-reviewer-agent` (≤3× per fail point) | — |
| 11 | Update `README.md` on completion | — |

### 9.4 Hand-off inputs to figma-design-agent

- `requirement.md` path: `specs/2026-08-11-saas-website/requirement.md`
- Figma URL: `https://www.figma.com/design/T2MG2oOFS532DpKLXcP8gX/Nexus?node-id=0-1&m=dev&t=6YTKdKQzr9KjMGYR-1`
- File key: `T2MG2oOFS532DpKLXcP8gX`
- node-id: `0-1` (API `0:1`)
- Output expected: `specs/2026-08-11-saas-website/figma-extract.md` + diff vs `requirement.md` (categories: Missing in spec / Missing in Figma / Mismatch / Outdated).

---

## 10. Decisions Log

| # | Decision | Choice | Rationale |
|---|---|---|---|
| D1 | Design source | Figma-to-Code (URL + node-id provided) | Repo name + Figma MCP available; user chose spec-first then Figma diff |
| D2 | Information architecture | Single long-scroll page `/` + `/dev/catalog` | Simplest, showcase-friendly, matches 1920px-desktop emphasis |
| D3 | Tech stack | Vite + React 18 + TS + MUI v6 + Emotion | Frontend-only; MUI's built-in styling per user preference |
| D4 | Responsive scope | Desktop-primary (1920px) only | Matches brief emphasis; smallest scope |
| D5 | Build approach | Approach C — Foundation + JIT extraction | Visible progress + genuine reusable library; best fit for Figma diff |
| D6 | Chart library | Recharts (restyled) | MUI ships no charts; Recharts is the most flexible; overridable later |
| D7 | Dark mode | Out of scope | Brief specifies a light aesthetic; tokens structured for future add |
| D8 | Brand | Nexus (from Figma file name) | Confirmed by user-provided Figma source |
| D9 | Branch naming | `feature/frontend/nexus-showcase` | User slash-separated pattern |
| D10 | Commits | Pushed, no silent skips | User preference |

---

## 11. Open Items

None. All decisions locked. The Figma diff (§9) is the next source of change and is handled as a structured update step, not an open item.
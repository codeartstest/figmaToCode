# Nexus SaaS Website — Tasks Breakdown (tasks.md)

- **Project**: Nexus — 4-page enterprise SaaS marketing website (Figma-faithful)
- **Epic**: `NEXUS-SAAS-SITE`
- **Spec refs**: `requirement.md` (§3 page structure, §4 FRs, §6 ACs), `figma-extract.md` (tokens + asset manifest)
- **Build approach**: Approach C — Foundation + Just-in-Time component extraction
- **Parallelization cap**: max 5 Tasks in flight simultaneously (SDLC orchestrator rule)
- **Fail-loop cap**: ≤3 retries per fail point before escalating

---

## 0. Asset & file map (for all agents)

Figma-exported assets already on disk under `src/assets/figma/` (do NOT re-export):

```
src/assets/figma/
  logo-mark-chart-network.svg   navbar + footer logo mark (14×14)
  logo-atom-placeholder.svg     generic placeholder (trusted-by logos, footer mark)
  icon-trending-up.svg          features card #1 (24×24)
  icon-shield-check.svg         features card #2 (24×24)
  icon-chart-network-feature.svg features card #3 (24×24)
  icon-check-circle.svg         pricing checklist (10×10)
  icon-mail.svg                 contact info (20×20)
  icon-phone-call.svg           contact info (20×20)
  icon-map-pin.svg              contact info (20×20)
  icon-sun.svg                  theme toggle — light (18×18)
  icon-moon.svg                 theme toggle — dark (18×18)
  avatar-marcus-chen.png        team #1 (1024×1024)
  avatar-zarah-vance.png        team #2
  avatar-liam-oconnor.png       team #3
  avatar-devon-brooks.png       team #4
```

> Trusted-by "logos" (Vercel/Stripe/Figma/Linear/Supabase/Datadog) all reuse the one generic `atom` SVG in Figma. Keep as placeholder wordmarks for now; real brand SVG sourcing is a follow-up (not a blocker).

---

## 1. Work Item Hierarchy (Epic → Issue → Task)

```
Epic: NEXUS-SAAS-SITE  (one epic, 4-page Figma-faithful build)
 |
 +-- Issue 1  Design-System Foundation          [BLOCKER]   agent:frontend
 +-- Issue 2  App Shell: Routing + Theme         [after 1]  agent:frontend
 +-- Issue 3  Home page (/)                      [after 1,2] agent:frontend   \
 +-- Issue 4  Pricing page (/pricing)            [after 1,2] agent:frontend    |  PARALLEL
 +-- Issue 5  About page (/about)                [after 1,2] agent:frontend    |  (max 5)
 +-- Issue 6  Contact page (/contact)            [after 1,2] agent:frontend    |
 +-- Issue 7  Catalog (/dev/catalog)              [after 1]  agent:frontend   /
 +-- Issue 8  Quality Gate (tests + review + CI) [after 3-7] mixed agents
```

### Issue 1 — Design-System Foundation  ·  `agent:frontend`  ·  BLOCKER for all others

| Task ID | Task | Acceptance | Deps |
|---|---|---|---|
| T1.1 | Project scaffold: Vite + React 18 + TS(strict) + MUI v6 + Emotion + react-router-dom + ESLint + Prettier. Init `vite.config.ts`, `tsconfig.json`, `.eslintrc`, `.prettierrc`, `index.html`. | `npm run dev` serves blank app; `tsc --noEmit` clean; `npm run lint` clean. | — |
| T1.2 | Theme tokens + ThemeProvider: `theme/palette.ts` (light + dark per requirement.md §2.1-2.2), `typography.ts` (§2.3), `shadows.ts`, `tokens.ts`; `ThemeProvider.tsx` wiring MUI `palette.mode`. | Catalog later renders both themes; no hard-coded hex outside theme (AC-03). | T1.1 |
| T1.3 | Core primitives (`src/components/primitives/`): Button, IconButton, Link, Badge, Chip, Tag, Tooltip, Divider, Eyebrow, SectionHeading, Container, Section, Grid. | Each accepts theme tokens; renders in light + dark. | T1.2 |
| T1.4 | Inputs (`src/components/inputs/`): TextField, Checkbox, SegmentedToggle (Monthly/Annual), ThemeToggle (sun/moon icon button). | SegmentedToggle exposes `value` + `onChange`; ThemeToggle persists to `localStorage("nexus-theme")`, honors `prefers-color-scheme`. | T1.2 |
| T1.5 | Data-display + marketing primitives: Card, IconTile, InfoListItem, StatCard, Avatar, AvatarGroup, FeatureCard, PricingCard, TeamCard, TrustedByLogos, ContactForm. | FeatureCard/PricingCard/TeamCard/TrustedByLogos consume typed props matching `src/data/*` interfaces. | T1.3 |
| T1.6 | Layout (`src/components/layout/`): Navbar, Footer, PageShell, SectionDivider. Navbar = logo wordmark "Nexus" + nav links + Sign In + Get Started + ThemeToggle. Footer = 3 link cols + logo + legal. | Navbar active-link highlight via `useLocation` (`aria-current="page"`). | T1.3, T1.4 |
| T1.7 | Unit tests for primitives + inputs (Vitest + React Testing Library): Button states, SegmentedToggle change, ThemeToggle persistence. | `npm run test` green; coverage on primitives >= 80%. | T1.3, T1.4 |

### Issue 2 — App Shell: Routing + Theme  ·  `agent:frontend`  ·  after Issue 1

| Task ID | Task | Acceptance | Deps |
|---|---|---|---|
| T2.1 | `App.tsx` react-router routes: `/`, `/pricing`, `/about`, `/contact`, `/dev/catalog`; `<PageShell>` wrapper (Navbar + `<Outlet>` + Footer). | All 5 routes resolve; nav highlights active; no full reloads (FR-01). | T1.6 |
| T2.2 | Theme toggle end-to-end: `ThemeToggle` flips MUI `palette.mode`; persisted across navigation + reload; first-visit honors `prefers-color-scheme`. | FR-11, AC-06 satisfied. | T1.4, T2.1 |
| T2.3 | Routing + theme integration test (Vitest): navigate between routes, toggle theme, assert persistence. | Test green. | T2.1, T2.2 |

### Issue 3 — Home page (/)  ·  `agent:frontend`  ·  after Issues 1,2  ·  PARALLEL with 4,5,6,7

| Task ID | Task | Acceptance | Deps |
|---|---|---|---|
| T3.1 | Hero section (`src/sections/Hero.tsx`): 64px/ExtraBold H1 + lead + 2 CTAs; text-only (no mockup/floating-cards/gradient-mesh per Figma); fade/slide-up entrance, disabled when reduced-motion. | FR-02, AC-01 (home renders Hero). | T1.3 |
| T3.2 | Trusted-by section (`src/sections/TrustedBy.tsx`): 6 logo wordmarks in a static row; optional "Trusted by" eyebrow. NO marquee. | FR-03. | T1.5 |
| T3.3 | Features section (`src/sections/Features.tsx`): 3 `FeatureCard`s with `IconTile` (accent-tint bg) + title + desc; hover lift; NO modal. | FR-04. | T1.5 |
| T3.4 | Home mock data (`src/data/hero.ts`, `trustedBy.ts`, `features.ts`) + `pages/HomePage.tsx` integration composing Hero → TrustedBy → Features. | AC-01 home page complete; data typed (no `any`). | T3.1, T3.2, T3.3 |

### Issue 4 — Pricing page (/pricing)  ·  `agent:frontend`  ·  after Issues 1,2  ·  PARALLEL

| Task ID | Task | Acceptance | Deps |
|---|---|---|---|
| T4.1 | Pricing section (`src/sections/Pricing.tsx`): 3 `PricingCard`s; middle highlighted ("Popular Choice" badge + 2px solid accent border + elevated shadow); `SegmentedToggle` (Monthly/Annual) switches prices; per-tier feature checklist with `icon-check-circle.svg`. NO MUI Switch, NO "Save 20%", NO gradient border. | FR-05, D13. | T1.4, T1.5 |
| T4.2 | Pricing mock data (`src/data/pricing.ts`: 3 tiers × monthly/annual, features[], popular flag, badge text) + `pages/PricingPage.tsx`. | AC-01 pricing page complete. | T4.1 |

### Issue 5 — About page (/about)  ·  `agent:frontend`  ·  after Issues 1,2  ·  PARALLEL

| Task ID | Task | Acceptance | Deps |
|---|---|---|---|
| T5.1 | Philosophy section (`src/sections/Philosophy.tsx`): eyebrow + H2 + lead "Built by engineers, for engineers" + supporting copy. | FR-06. | T1.3 |
| T5.2 | Stats row (`src/sections/Stats.tsx`): 4 `StatCard`s (40px/800 numeral + label); count-up on scroll-into-view via IntersectionObserver; static when reduced-motion. | FR-07, AC-07. | T1.5 |
| T5.3 | Team grid (`src/sections/Team.tsx`): 4 `TeamCard`s using `avatar-marcus-chen.png`, `avatar-zarah-vance.png`, `avatar-liam-oconnor.png`, `avatar-devon-brooks.png`; avatar + name + role only (NO socials/badges per Figma). | FR-08, D17. | T1.5 |
| T5.4 | About mock data (`src/data/about.ts` philosophy+stats, `team.ts`) + `pages/AboutPage.tsx` composing Philosophy → Stats → Team. | AC-01 about page complete. | T5.1, T5.2, T5.3 |

### Issue 6 — Contact page (/contact)  ·  `agent:frontend`  ·  after Issues 1,2  ·  PARALLEL

| Task ID | Task | Acceptance | Deps |
|---|---|---|---|
| T6.1 | Contact section (`src/sections/Contact.tsx`): `ContactForm` (name, email, message — 3 fields, NO company per Figma) with client-side validation (required, email format); 3 `InfoListItem`s using `icon-mail.svg`, `icon-phone-call.svg`, `icon-map-pin.svg`; NO map, NO 3 office cards. | FR-09, D17. | T1.4, T1.5 |
| T6.2 | Contact mock data (`src/data/contact.ts`) + `pages/ContactPage.tsx`; on submit show MUI `Snackbar` success + reset form (no backend). | FR-09 b, AC-05 (form submit). | T6.1 |

### Issue 7 — Catalog (/dev/catalog)  ·  `agent:frontend`  ·  after Issue 1 (can start parallel with Issue 2)

| Task ID | Task | Acceptance | Deps |
|---|---|---|---|
| T7.1 | `pages/CatalogPage.tsx` rendering every component from §2.5 of requirement.md with states (default/hover/focus/disabled) in BOTH light + dark, with a theme toggle on the page. | AC-02 satisfied; not linked from marketing pages (direct URL only). | T1.3, T1.4, T1.5, T1.6 |

### Issue 8 — Quality Gate  ·  mixed agents  ·  after Issues 3–7

| Task ID | Task | Agent | Acceptance | Deps |
|---|---|---|---|---|
| T8.1 | Playwright E2E (Microsoft Playwright CLI per user preference): visit all 4 pages; toggle theme + assert persistence; switch pricing Monthly↔Annual; fill + submit contact form (assert success toast); keyboard-only nav. Visual screenshot diff at 1440px in light + dark. | `agent:tester` | AC-04, AC-05, AC-06, AC-07, AC-10. | Issues 3–7 |
| T8.2 | PR code review: type safety (no `any`), token-only styling (AC-03), a11y (ARIA/contrast), MUI idioms, no console warnings. Loop ≤3× per fail point. | `agent:code-reviewer` | AC-03, NFR-03, NFR-05; review sign-off. | Issues 3–7 |
| T8.3 | CI pipeline: `npm run build` (dist/ no errors), `tsc --noEmit`, `npm run lint` clean; Lighthouse desktop >= 90 on `/` + `/pricing` at 1440px. | `agent:devops` | AC-04, AC-11, NFR-06. | Issues 3–7 |

---

## 2. Parallelization plan (max 5 in flight)

```
Time -->
Phase 1 (serial, BLOCKER):  [== Issue 1 Foundation (T1.1..T1.7) ==]
                                    |
Phase 2 (serial):                   [== Issue 2 App Shell (T2.1..T2.3) ==]
                                    |
Phase 3 (parallel, <=5):     [I3 Home][I4 Pricing][I5 About][I6 Contact][I7 Catalog]
                                    |
Phase 4 (serial):                   [== Issue 8 Quality Gate (T8.1..T8.3) ==]
```

- Phase 3: 5 Issues in parallel (the orchestrator cap). Each Issue's internal tasks run serially within its agent stream.
- If any Phase-3 Issue fails its review (T8.2) ≤3×, dispatch a `agent:bug-fix-agent` (or return to the originating `agent:frontend`) for the specific Task, then re-run T8.1/T8.2.
- Bug fixes count toward the ≤3 retry cap per fail point before escalating to the user.

---

## 3. Dependencies & cross-links

- Issue 1 BLOCKS Issues 2–7 (no section can build without tokens + primitives).
- Issue 2 BLOCKS Issues 3–6 (pages need routing + PageShell + theme).
- Issue 7 needs only Issue 1 (catalog is component-only, no routing beyond its own route — but its route is wired in T2.1; safe to start T7.1 in Phase 3 alongside pages).
- Issue 8 BLOCKS release; depends on Issues 3–7 done.
- Cross-link (Blocks/Relates) in Azure DevOps: Issue 2 `Relates` Issue 1; Issues 3–6 `Relates` Issue 2; Issue 8 `Blocks` Epic closure.

---

## 4. Routing labels summary (applied to Tasks, not Issues)

```
agent:frontend       T1.1-T1.7, T2.1-T2.3, T3.1-T3.4, T4.1-T4.2, T5.1-T5.4,
                     T6.1-T6.2, T7.1
agent:tester         T8.1
agent:code-reviewer  T8.2
agent:devops         T8.3
agent:backend        (none — frontend-only project)
```

---

## 5. Verification commands (user runs manually per preference)

```powershell
npm run dev           # dev server
npm run build         # production build -> dist/
npm run test          # Vitest unit tests
npx playwright test   # E2E (after T8.1)
npm run lint          # ESLint + Prettier
npx tsc --noEmit      # type check
```

---

## 6. Open items

None. All Tasks traced to a requirement.md FR/AC. Ready for Azure DevOps Epic → Issue → Task hierarchy creation (next step, §9.3 step 8 of requirement.md).
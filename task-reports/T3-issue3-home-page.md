# T3 — Issue 3: Home page (`/`) — Task Report

- **Agent**: frontend-agent
- **Branch**: `feature/frontend/home-page` (from `feature/frontend/app-shell`)
- **Start**: 2026-08-12 08:55:55 · **End**: 2026-08-12 09:28:56
- **Status**: DONE

## 1. Scope (from tasks.md Issue 3 + pm-agent dispatch)

| Task | Work item | Summary | Status |
|---|---|---|---|
| T3.1 | #253 | Hero section (`src/sections/Hero.tsx`) | ✅ DONE |
| T3.2 | #254 | Trusted-by section (`src/sections/TrustedBy.tsx`) | ✅ DONE |
| T3.3 | #255 | Features section (`src/sections/Features.tsx`) | ✅ DONE |
| T3.4 | #256 | Home integration (`src/pages/HomePage.tsx`) + mock data | ✅ DONE |

## 2. What was implemented

### T3.1 #253 — Hero (`src/sections/Hero.tsx`)
- 64px/ExtraBold H1 via `Typography variant="hero"` (token = 64/1.1/800).
- Lead copy via `Typography variant="subtitle1"` (token = 18/1.6/400).
- 2 CTAs: primary **"Get Started"** → `/pricing`, ghost **"Sign In"** → `/contact` (per dispatch; navigation via `useNavigate` — type-safe, real `<button>` semantics, global accent focus ring).
- **Text-only**: no dashboard mockup, no floating glass cards, no gradient mesh, no `<img>` (asserted by test).
- **Entrance**: subtle fade + slide-up on mount driven by an `entered` flag; rise distance sourced from `theme.spacing(2)` (no hard-coded px — AC-03). The global `CssBaseline` override forces `transition-duration: 0.001ms !important` under `prefers-reduced-motion: reduce` → instant, no motion (NFR-03c / S-02c).
- Consumes `heroContent` from `src/data/hero.ts`.

### T3.2 #254 — TrustedBy (`src/sections/TrustedBy.tsx`)
- 6 logo wordmarks (Vercel, Stripe, Figma, Linear, Supabase, Datadog) in a **static** row via the shared `TrustedByLogos` marketing component — **no marquee/auto-scroll** (asserted each name appears exactly once).
- Optional **"Trusted by"** eyebrow above the row.
- Per tasks.md §0 / figma-extract.md note: the 6 Figma logos all reuse `logo-atom-placeholder.svg`; the established placeholder pattern renders bold text wordmarks (real brand SVG sourcing is a documented follow-up, not a blocker).
- Consumes `trustedByLogos` from `src/data/trustedBy.ts`.

### T3.3 #255 — Features (`src/sections/Features.tsx`)
- 3 `FeatureCard`s, each with `IconTile` (accent-tint bg via `theme.palette.nexus.accent.tint`) + title (h3) + description.
- 3 Figma feature icons wired by name: `trending-up` → `TrendingUpIcon`, `shield-check` → `ShieldCheckIcon`, `chart-network` → `ChartNetworkFeatureIcon` (inline theme-aware components from `components/icons/icons.tsx`).
- Hover lift baked into `FeatureCard` (`translateY(-4px)` + shadow). **No modal/dialog** (asserted by test).
- Responsive grid: 1 column below `md`, 3 columns at `md`+ for graceful reflow without dedicated mobile breakpoints (NFR-02b).
- Consumes `featureItems` from `src/data/features.ts`.

### T3.4 #256 — Home integration + mock data
- `src/pages/HomePage.tsx` stub replaced: composes `<Hero/>` → `<TrustedBy/>` → `<Features/>` (order per requirement.md §3).
- Filled typed mock data (zero `any`):
  - `src/data/hero.ts` → `heroContent: HeroContent`
  - `src/data/trustedBy.ts` → `trustedByLogos: TrustedByLogo[]` (6)
  - `src/data/features.ts` → `featureItems: FeatureItem[]` (3)
- Updated `src/__tests__/routing.test.tsx` home assertion from stub heading `'Nexus — Home'` to the real Hero H1 `'Ship faster with the platform engineers trust'`.

## 3. Test-environment fix (pre-existing, not Issue 3 code)

`npm run test` on the base `feature/frontend/app-shell` branch exited 1 due to an **unhandled rejection** in Issue 2's routing test ("theme mode persists across route navigation"): react-router v6's data router constructs an internal `new Request(url, { signal })` during navigation, and under Vitest's jsdom env on Node 24 the global `AbortSignal` is rejected by undici's `Request` (`Expected signal to be an instance of AbortSignal`). Confirmed pre-existing by stashing Issue 3 work and running the routing test on the clean base (same 1 error, 23/23 tests passing).

**Fix** (`src/test/setup.ts`, +15 lines): a test-only `Request` subclass strips the abort signal before delegating to undici. No real network fetches occur in jsdom tests, so this is safe. Production code is untouched. After the fix: 85/85 tests pass, exit 0.

## 4. Verification (all clean)

```
npx tsc --noEmit   → exit 0
npm run lint       → exit 0
npm run test       → 9 files, 85 tests passed, exit 0
npm run build      → 957 modules transformed, dist/ produced, exit 0
```

New tests added (14 total):
- `src/sections/__tests__/Hero.test.tsx` — 6 tests (H1 copy, subtitle, both CTAs, navigate → /pricing, navigate → /contact, text-only no `<img>`)
- `src/sections/__tests__/TrustedBy.test.tsx` — 3 tests (eyebrow, 6 wordmarks, no marquee duplication)
- `src/sections/__tests__/Features.test.tsx` — 5 tests (heading, 3 titles, 3 descriptions, 3 svgs, no dialog)

Pre-existing tests still green: routing (23), Button (10), Primitives (22), SegmentedToggle (5), ThemeToggle (5), Inputs (6) = 71.

## 5. Files changed

**New:**
- `src/sections/Hero.tsx`
- `src/sections/TrustedBy.tsx`
- `src/sections/Features.tsx`
- `src/sections/__tests__/Hero.test.tsx`
- `src/sections/__tests__/TrustedBy.test.tsx`
- `src/sections/__tests__/Features.test.tsx`

**Modified:**
- `src/data/hero.ts` (interface + `heroContent` mock)
- `src/data/trustedBy.ts` (interface + `trustedByLogos` mock)
- `src/data/features.ts` (interface + `featureItems` mock)
- `src/pages/HomePage.tsx` (stub → Hero+TrustedBy+Features)
- `src/__tests__/routing.test.tsx` (home heading assertion)
- `src/test/setup.ts` (pre-existing AbortSignal test-env fix)

## 6. Self-review

- **Completeness**: All 4 tasks (T3.1–T3.4) implemented per spec §3 S-02/S-03/S-04, FR-02/03/04, and the dispatch CTAs. Text-only hero, static trusted-by, 3 feature cards, no modal — all asserted by tests.
- **AC-03 (token-only)**: All styling via `styled()` + theme tokens (`theme.spacing`, `theme.palette.nexus.*`, `theme.transitions`). Grep for hard-coded hex/`px` in `src/sections/` returns only comment/doc matches (task IDs `#253`, `64px` in JSDoc) — no hard-coded style values in code.
- **A11y**: Hero CTAs are real `<button>`s (global 2px accent focus ring via CssBaseline); H1 is semantic `component="h1"`; feature titles `component="h3"`. Reduced-motion degrades entrance to instant via global override.
- **No `any`**: all mock data typed via existing interfaces; `Record<FeatureIconName, FeatureIconComponent>` for the icon map.
- **YAGNI**: built exactly the 3 sections + data the spec requires; no extra components.
- **Discipline**: did not touch other pages' files (Pricing/About/Contact/Catalog stubs untouched). Only touched shared test infra (`setup.ts`) to clear a pre-existing failure — documented and minimal.

## 7. Concerns / deviations

- **Test-env fix touches shared `src/test/setup.ts`** (owned by Issue 1). This was necessary to achieve the required clean `npm run test` (the base branch itself fails with an unhandled rejection on Node 24). The fix is test-only, production-untouched, and benefits all issues. Flagging for reviewer awareness.
- **Trusted-by logos are text wordmarks**, not the `logo-atom-placeholder.svg` asset. This matches the existing `TrustedByLogos` component contract and the documented placeholder pattern (tasks.md §0: "Keep as placeholder wordmarks for now; real brand SVG sourcing is a follow-up, not a blocker"). No deviation from the established Issue 1 design.
- **Hero CTA navigation uses `useNavigate`** rather than `component={RouterLink}`. Rationale: the `Button` primitive's fixed `ButtonProps` interface doesn't preserve MUI's polymorphic `component` typing, so `component={RouterLink} to="..."` would fail `tsc`. `useNavigate` is type-safe (no `any`), accessible (real button + focus ring), and SPA-navigates correctly (asserted by tests). Trade-off: no middle-click-to-new-tab on CTAs — acceptable for marketing CTAs.

## 8. Commits (pushed to `origin/feature/frontend/home-page`)

| SHA | Subject |
|---|---|
| `3754bbc` | feat(T3.1 #253): Hero section — 64px/ExtraBold H1 + lead + 2 CTAs; token-sourced fade/slide-up entrance; text-only; 6 tests |
| `e393aa9` | feat(T3.2 #254): TrustedBy section — 6 static logo wordmarks + eyebrow; 3 tests |
| `21cfec4` | feat(T3.3 #255): Features section — 3 FeatureCards + IconTile, hover lift, no modal; 5 tests |
| `2b02647` | test(setup): strip abort signal on test-only Request ctor (pre-existing Node 24 + jsdom + undici fix) |
| `7112a1e` | feat(T3.4 #256): HomePage integration — Hero → TrustedBy → Features; typed mock data; routing test update |
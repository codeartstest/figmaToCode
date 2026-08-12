# T4 — Issue 4: Pricing page (`/pricing`)

- **Agent**: frontend-agent
- **Branch**: `feature/frontend/pricing-page` (fresh, from `feature/frontend/app-shell` @ `ce6852f`)
- **Start**: 2026-08-12 07:53:11
- **End**: 2026-08-12 08:24:35
- **Status**: DONE

---

## 1. Tasks implemented

| Task | Work Item | Status | Evidence |
|---|---|---|---|
| T4.1 | #257 — Pricing section | DONE | `src/sections/Pricing.tsx` (3 `PricingCard`s + `SegmentedToggle` Monthly/Annual + Popular Choice badge); `src/data/pricing.ts` (3 typed tiers × monthly/annual + `PricingFeature {label, included}`); `src/components/marketing/PricingCard.tsx` (checklist with `icon-check-circle.svg` for included + muted dash for excluded; 2px solid accent border + elevated shadow on popular); `src/theme/shadows.ts` (added elevated shadow at index 2). 9 PricingCard tests + 9 Pricing section tests all passing. |
| T4.2 | #258 — Pricing integration | DONE | `src/pages/PricingPage.tsx` replaced stub with `<Pricing/>`; `src/data/pricing.ts` filled with 3 tiers (Free $0/$0, Pro $29/$290 popular, Team $79/$790) × 8 feature rows with per-tier `included` flags; `src/__tests__/routing.test.tsx` heading assertion updated from stub copy to real H2. |

---

## 2. D13 compliance (Figma wins — verified)

- ✅ **Segmented control** (not MUI `Switch`) — `SegmentedToggle` with `role="radiogroup"`.
- ✅ **"Popular Choice" badge** on the middle tier — `Badge tone="accent"`.
- ✅ **2px solid accent border** on the popular card — `borderWidth: 2, borderColor: theme.palette.primary.main`.
- ✅ **Elevated shadow** on the popular card — `theme.shadows[2]` (0 8px 24px rgba, theme-aware).
- ✅ **NO "Save 20%" badge** — negative assertion in `Pricing.test.tsx`.
- ✅ **NO gradient border** — solid `borderColor` only.
- ✅ Feature checklist uses `icon-check-circle.svg` (via `CheckCircleIcon`) for included rows; muted 10×10 dash icon for excluded rows.

---

## 3. Files changed

### New
- `src/sections/Pricing.tsx` — Pricing section (3 cards + toggle + state).
- `src/sections/__tests__/Pricing.test.tsx` — 9 behavior tests.
- `src/components/marketing/__tests__/PricingCard.test.tsx` — 9 behavior tests.

### Modified
- `src/data/pricing.ts` — `PricingFeature` interface + `pricingTiers` mock data (3 tiers, no `any`).
- `src/components/marketing/PricingCard.tsx` — feature checklist with included/excluded state; popular border + elevated shadow; semantic `<ul>/<li>`.
- `src/theme/shadows.ts` — added elevated shadow at index 2 for the popular card.
- `src/pages/PricingPage.tsx` — replaced stub with `<Pricing/>`.
- `src/__tests__/routing.test.tsx` — updated `/pricing` heading assertion to real H2.
- `src/components/primitives/__tests__/__snapshots__/Button.test.tsx.snap` — regenerated (theme hash shifted by new shadow token; Button rendered output unchanged).

---

## 4. Verification (clean)

| Command | Result | Notes |
|---|---|---|
| `npx tsc --noEmit` | ✅ exit 0 | No type errors. No `any`. |
| `npm run lint` | ✅ exit 0 | ESLint + Prettier clean. |
| `npm run test` | ✅ 89/89 passing (8 test files) | 18 new tests (9 PricingCard + 9 Pricing section). 1 pre-existing unhandled AbortSignal rejection in T2.3 routing test (confirmed on base branch `ce6852f` — jsdom/undici compat issue, not from this change). |
| `npm run build` | ✅ exit 0 | `dist/` produced; 954 modules transformed; 359.22 kB JS (116.51 kB gzip). |

---

## 5. Test evidence

### PricingCard (9 tests)
```
✓ PricingCard > renders the tier name
✓ PricingCard > renders the monthly price with /mo suffix
✓ PricingCard > renders the annual price with /yr suffix
✓ PricingCard > renders the CTA label
✓ PricingCard > renders the Popular Choice badge on the popular tier
✓ PricingCard > does NOT render a badge on a non-popular tier
✓ PricingCard > renders all feature labels
✓ PricingCard > renders the description
✓ PricingCard > renders in dark theme without crashing
```

### Pricing section (9 tests)
```
✓ Pricing section > renders the section heading + 3 tier names
✓ Pricing section > renders the Popular Choice badge on the middle tier
✓ Pricing section > does NOT render a "Save 20%" badge (D13 negative assertion)
✓ Pricing section > shows monthly prices by default
✓ Pricing section > switches to annual prices when the Annual segment is clicked
✓ Pricing section > switches back to monthly when Monthly is clicked after Annual
✓ Pricing section > renders the billing period radiogroup with an accessible label
✓ Pricing section > renders all 3 CTA buttons
✓ Pricing section > renders in dark theme without crashing
```

---

## 6. Commits + push

| SHA | Subject |
|---|---|
| `c99a846` | `feat(T4.1 #257): Pricing section — 3 PricingCards + SegmentedToggle (Monthly/Annual) + Popular Choice badge` |
| `78411a9` | `feat(T4.2 #258): PricingPage integration — render <Pricing/>, update routing test heading` |

**Pushed**: `origin/feature/frontend/pricing-page` (new branch, 2 commits ahead of `feature/frontend/app-shell`).

---

## 7. Self-review

**Completeness**: ✅ All T4.1 + T4.2 acceptance criteria met. D13 verified (segmented toggle, Popular Choice badge, 2px solid border, elevated shadow; no MUI Switch, no "Save 20%", no gradient border). Feature checklist uses `icon-check-circle.svg` with muted dash for excluded items.

**Quality**: ✅ Token-only styling (AC-03) — all colors/spacing/radius/shadow via `theme.palette` / `theme.shadows` / `radius` / `theme.spacing`. No hard-coded hex/px in section or card code. Semantic HTML (`<section>`, `<ul>/<li>`). A11y: `role="radiogroup"` + `aria-label` on toggle; `aria-hidden` on decorative icons; `text.disabled` for excluded features (WCAG AA).

**Discipline**: ✅ Only built what was requested. Followed existing patterns (`styled()`, `renderWithTheme`, token-only). Did NOT touch other pages' files (only `PricingPage.tsx` which is in scope).

**Type safety**: ✅ No `any` (NFR-05). `PricingFeature` and `PricingTier` interfaces typed. The `as BillingPeriod` cast in `onChange` is a safe narrowing cast (SegmentedToggle's API emits `string`; the only possible values are `'monthly' | 'annual'` from the fixed options array) — not an `any`.

**Testing**: ✅ Behavior-focused (tier names, prices, badge presence/absence, toggle switching, CTA labels, dark theme). Mock data typed. No real backend hit. 89/89 passing.

---

## 8. Concerns / deviations

- **Pre-existing unhandled rejection**: The T2.3 routing test (`theme mode persists across route navigation`) emits an unhandled `AbortSignal` rejection in jsdom. Confirmed pre-existing on the base branch `ce6852f` (before any of my changes). Not a test failure — all 89 tests pass. Root cause: react-router v6 internal navigation uses `AbortSignal` in a way jsdom/undici doesn't fully support. Out of scope for Issue 4.
- **Button snapshot regeneration**: My `shadows.ts` change (added elevated shadow at index 2) shifted Emotion class hashes theme-wide, causing the pre-existing `Button.test.tsx` snapshot to mismatch. Regenerated with `vitest --update`. The Button's actual rendered output is unchanged; only the Emotion hash in the class name shifted. This is a known fragility of snapshot tests that capture full DOM.
- **`as BillingPeriod` cast**: Used in `Pricing.tsx` `onChange`. Safe narrowing (not `any`), but noted for transparency. A generic `SegmentedToggle<T>` would remove the cast — out of scope for Issue 4.
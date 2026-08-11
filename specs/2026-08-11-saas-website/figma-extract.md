# Nexus — Figma Design Extract (`figma-extract.md`)

- **Extracted by**: figma-design-agent (Figma MCP exclusive consumer)
- **Extract date**: 2026-08-11
- **Figma file**: `Nexus` — `https://www.figma.com/design/T2MG2oOFS532DpKLXcP8gX/Nexus?node-id=0-1`
- **File key**: `T2MG2oOFS532DpKLXcP8gX`
- **Root node-id queried**: `0:1` (canvas "Page 1")
- **Comparison baseline**: `requirement.md` (§2 token defaults, §2.4 component inventory, §3 section map, FR-01…FR-17)
- **Assets exported to**: `src/assets/figma/` (15 files — 4 PNG avatars + 11 SVG icons)

---

## a. Design Overview

| Property | Figma value | Spec (§2.3 / §1.1) | Match |
|---|---|---|---|
| Canvas / page width | **1440 px** (`layout_a09b4c48`, `width:1440`) | 1920 px primary | MISMATCH |
| Content side padding | 80 px horizontal (→ content ≈ 1280 px) | 1280 px max content, 24 px gutters | partial |
| Primary breakpoint | 1440 px (single desktop size) | 1920 px pixel-perfect | MISMATCH |
| Frame layout | Each page = top-level FRAME `template=EL-2746787d` (column, stretch, white bg) | Single long-scroll `/` stacking 16 sections | MISMATCH (see below) |
| Mode | Light pages **+ full dark-mode variants** of every page | "No dark mode" (§1.2, D7) | MISMATCH |

### Top-level frames (pages) found on canvas "Page 1" `#0:1`

The Figma file is structured as **8 separate page-frames**, not one long-scroll page. 4 light pages each have a duplicate Navbar + Footer; 4 are dark-mode mirrors.

| # | Node name | Node-id | Theme | Sections inside |
|---|---|---|---|---|
| 1 | `home` | `10:7` | light | navbar, hero, logo-strip, features, footer |
| 2 | `pricing` | `10:106` | light | navbar, pricing-hero+toggle, pricing-cards, footer |
| 3 | `about` | `10:274` | light | navbar, about-hero (philosophy), stats-row, team-section, footer |
| 4 | `contact` | `10:361` | light | navbar, split-contact-section, footer |
| 5 | `home-dark` | `13:7` | dark | mirror of `home` |
| 6 | `pricing-dark` | `13:117` | dark | mirror of `pricing` |
| 7 | `about-dark` | `13:302` | dark | mirror of `about` |
| 8 | `contact-dark` | `13:391` | dark | mirror of `contact` |

**Structural delta vs spec §3:** the spec mandates a single long-scroll route `/` stacking 16 sections (1→16) plus `/dev/catalog`. Figma instead splits content across 4 light pages, each carrying its own Navbar + Footer, and adds 4 dark-mode variants the spec explicitly excludes.

---

## b. Color Tokens

Every fill color detected in the node tree, mapped to `requirement.md` §2.1 token names.

### Light theme fills

| Figma hex / fill var | Figma usage | Spec token (§2.1) | Spec default | Status |
|---|---|---|---|---|
| `#FFFFFF` (`fill_658ab2fa`) | page surface, button bg, cards | `bg.primary` | `#FFFFFF` | MATCH |
| `#0F172A` (`fill_78125c34`) | hero H1, logo text, strong text | `ink.strong` | `#0B1222` | MISMATCH (slate-900) |
| `#1B2330` | — (not used) | `ink.base` | `#1B2330` | not present |
| `#64748B` (`fill_ba795e8a`) | hero subtitle, body, muted text | `ink.muted` | `#5A6477` | MISMATCH (slate-500) |
| `#475569` (`fill_e4a94f71`) | inactive nav items | `ink.muted` (alt) | `#5A6477` | MISMATCH (slate-600) |
| `#3B82F6` (`fill_49d07232`) | logo mark, primary button, active nav, accent | `accent.primary` | `#2D6BFF` | MISMATCH (blue-500) |
| `#F8FAFC` (`fill_85065e9e`) | input bg, theme-toggle bg, stats row bg, form col bg | `bg.subtle` | `#F7F8FA` | MISMATCH (slate-50) |
| `#EFF6FF` (`fill_13cb9f8f`) | feature icon tile bg, check-circle tile bg | — | — | NEW TOKEN (`accent.tint` blue-50) |
| `#E2E8F0` (`fill_c8fa25b1`) | borders / dividers / input stroke | `border.default` | `rgba(11,18,34,0.08)` | MISMATCH (solid slate-200) |
| `0px 4px 12px rgba(15,23,42,0.03)` (`effect_fbaa3d0c`) | card / pricing-card shadow | `shadow.soft` | `0 1px 2px rgba(11,18,34,.04), 0 8px 24px rgba(11,18,34,.06)` | MISMATCH (single-layer, lighter) |

### Dark theme fills (NEW — spec has no dark tokens)

| Figma hex / fill var | Figma usage | Status |
|---|---|---|
| `#0F172A` (`fill_78125c34`) | dark page surface | NEW TOKEN (`bg.dark`) |
| `#1E293B` (`fill_77831e72`) | dark navbar/buttons/cards (slate-800) | NEW TOKEN (`bg.darkElevated`) |
| `#334155` (`fill_dcace0a8`) | dark borders/strokes (slate-700) | NEW TOKEN (`border.dark`) |
| `#94A3B8` (`fill_a7308d45`) | dark muted text (slate-400) | NEW TOKEN (`ink.mutedDark`) |
| `#F8FAFC` (`fill_85065e9e`) | dark strong text (slate-50 inverted) | NEW TOKEN (`ink.strongDark`) |
| `rgba(29,78,216,0.13)` (`fill_6882f3f7`) | dark accent tint | NEW TOKEN (`accent.tintDark`) |

### Tokens absent from Figma

- `bg.elevated` (`rgba(255,255,255,0.72)` glass) — **not present**; no glassmorphism surfaces detected.
- `accent.gradient` (`linear-gradient(135deg,#0B1222→#2D6BFF)`) — **not present**; Figma uses solid `#3B82F6`, no gradient meshes.
- `status.success` / `status.warning` / `status.danger` — **not present** anywhere in the design (no positive/negative deltas, no warnings).

---

## c. Typography

Every text style detected, mapped to `requirement.md` §2.2 tokens. Inter is the only font family (no Geist / SF Pro fallback exercised).

| Figma style | Size / Line / Weight | Figma usage | Spec token (§2.2) | Spec size/weight | Status |
|---|---|---|---|---|---|
| `style_e73e611d` | 64px / 1.1em / **800** ExtraBold / center | hero H1 | `hero.display` | 72px / 1.05 / 700 / -0.03em | MISMATCH (64 vs 72, 800 vs 700, no negative tracking) |
| `style_b56029a0` | 52px / — / **800** | about hero H2 | `heading.xl` | 56px / 1.10 / 700 | MISMATCH (52 vs 56, 800 vs 700) |
| `style_c6900c53` | 48px / — / **800** | pricing hero H2 | `heading.xl` | 56px / 1.10 / 700 | MISMATCH (48 vs 56, 800 vs 700) |
| `style_d0ebb082` | 36px / — / **800** | features H2 | `heading.lg` | 40px / 1.15 / 600 | MISMATCH (36 vs 40, 800 vs 600) |
| `style_f0a9d7a9` | 40px / — / **800** | pricing price value | — | — | NEW TOKEN (`price.display`) |
| `style_71a83f1b` | 32px / — / **800** | stats values | — | — | NEW TOKEN (`stat.value`) |
| `style_7b40d8f7` | 28px / — / **800** | team H2 | `heading.md` | 28px / 1.20 / 600 | MISMATCH (800 vs 600, size matches) |
| `style_4d1c0ff0` | 18px / 1.6em / 400 / center / w600 | hero subtitle, about body | `body.lg` | 18px / 1.60 / 400 | MATCH |
| `style_bdc0b0c7` | 16px / 1.6em / 400 | contact body | `body.base` | 16px / 1.60 / 400 | MATCH |
| `style_7d6aea5a` | 16px / 1.6em / 400 / center | about hero body | `body.base` | 16px / 1.60 / 400 | MATCH |
| `style_e995e5c4` | 14px / 1.5em / 400 | feature desc, footer brand sub | `body.sm` | 14px / 1.55 / 400 | near-MATCH (1.5 vs 1.55) |
| `style_d6226fef` | 14px / — / 400 | footer links, stats labels, legal | `body.sm` | 14px / 1.55 / 400 | near-MATCH |
| `style_5dea1e0b` | 14px / — / **600** | active nav, button text, sign-in | `body.sm` (weight up) | 14px / 400 | MISMATCH (600 vs 400) |
| `style_d293234e` | 14px / — / **500** | inactive nav, "Save 20%" | `body.sm` (weight up) | 14px / 400 | MISMATCH (500 vs 400) |
| `style_afe4b35e` | **14px** / — / 600 / UPPER | section eyebrows | `eyebrow` | **12px** / 1.20 / 600 / UPPER / 0.08em | MISMATCH (14 vs 12, no tracking) |
| `style_8ca09dc3` | 12px / — / 600 (no UPPER) | trusted-by label | `eyebrow` | 12px / UPPER / 0.08em | MISMATCH (not uppercased) |
| `style_5a40495c` | 18px / — / 700 | logo wordmark, feature title | — | — | NEW TOKEN (`logo.wordmark` / `feature.title`) |
| `style_43426335` | 15px / — / 700 | trusted-by logo wordmarks | — | — | NEW TOKEN (15px off-scale) |
| `style_70093ab4` | 16px / — / 700 / center | team member name | — | — | NEW TOKEN (`name.title`) |
| `style_42391834` | **13px** / — / 400 / center | team member role | — | — | NEW TOKEN (13px off-scale) |
| `style_c5d2a607` | **13px** / — / 600 | form field labels | — | — | NEW TOKEN (13px off-scale) |
| `style_b5b20e67` | **11px** / — / 600 / UPPER | contact info labels | — | — | NEW TOKEN (11px off-scale) |
| `style_86c487a0` | **11px** / — / 700 / UPPER | "Popular Choice" badge | — | — | NEW TOKEN (11px badge) |
| `style_781cdc5a` | 16px / — / 700 | footer brand wordmark | — | — | NEW TOKEN (`brand.wordmark`) |
| `style_88da5c93` | 14px / — / 600 | footer column headings | — | — | NEW TOKEN (`footer.colHeading`) |
| `code.mono` | — | — | 14px / 1.60 / 500 (JetBrains/SF Mono) | — | NOT PRESENT (no mono text in Figma) |

**Pattern:** Figma leans heavily on Inter **ExtraBold 800** for all headings (spec uses 600/700), and introduces several off-scale sizes (11, 13, 15, 32, 40, 48, 52) not in the §2.2 scale.

---

## d. Spacing / Radius / Shadow / Grid

### Spacing scale observed
Figma uses these gap/padding values: `4, 8, 12, 14, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 100, 120`.
Spec §2.3 scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`.

→ **MISMATCH**: Figma adds `14, 20, 40, 56, 80, 100, 120` (not on the 8px base for 14). Section vertical paddings range 48–120 px; spec says 96–128 px (some Figma sections fall below, e.g. pricing hero bottom = 48 px).

### Radius
Observed: `6, 8, 9, 10, 12, 16, 20` px + `999` (pill on popular badge container uses 20).
Spec §2.3: `sm 8 / md 12 / lg 16 / xl 20 / pill 999`.

→ **MISMATCH**: Figma adds `6` (logo-mark), `9` (check tile), `10` (toggle container) — not in the radius scale.

### Shadow
Only one effect: `0px 4px 12px 0px rgba(15,23,42,0.03)`.
Spec `shadow.soft`: `0 1px 2px rgba(11,18,34,0.04), 0 8px 24px rgba(11,18,34,0.06)`.

→ **MISMATCH**: single-layer + much lighter (0.03 alpha); no layered elevation.

### Grid
- **Canvas**: 1440 px (spec 1920 px).
- **Content width**: ~1280 px (1440 − 2×80 px side padding) — matches spec max-width.
- **Column system**: no explicit 12-col grid; layouts use Auto Layout row/column + fixed widths (e.g. pricing cards 3-up, team 4-up).
- **Gutters**: feature grid gap 24 px (matches spec gutter); pricing/team grids gap 24 px.
- **z-index layers**: not expressed in static Figma data (nav/dropdown/modal/toast stacking must be inferred at build time).

---

## e. Section Inventory (visual order across all 4 light pages)

Numbered list of every section present in the Figma node tree. "Spec §#" maps to `requirement.md` §3 (1=Navbar … 16=Footer; —=/dev/catalog). "NO MATCH" = no spec counterpart.

| # | Figma node name | Node-id | One-line description | Spec §3 # | Match |
|---|---|---|---|---|---|
| 1 | `navigation-bar` (home) | `10:8` | logo + 3 nav links + Sign In + theme-toggle + Get Started | 1 | partial (simplified) |
| 2 | `hero-section` (home) | `10:21` | 64px H1 + subtitle + 2 CTAs (text-only, no mockup) | 2 | partial (no mockup/cards) |
| 3 | `logo-strip` (home) | `10:29` | trusted-by label + 6 logo wordmarks (static row) | 3 | partial (logos only, no KPIs) |
| 4 | `features-section` (home) | `10:50` | eyebrow + H2 + 3 feature cards | 4 | partial (3 vs 6–12) |
| 5 | `footer` (home) | `10:73` | brand col + 3 link cols + legal row | 16 | partial (no social/newsletter/lang) |
| 6 | `navigation-bar` (pricing) | `10:107` | duplicate navbar | 1 | duplicate |
| 7 | `hero-section` (pricing) | `10:120` | "Flexible Tiers" eyebrow + "Simple pricing" H2 + Monthly/Annual toggle | 9 | partial |
| 8 | `pricing-cards-section` (pricing) | `10:128` | 3 tiers (Free $0 / Pro $29 / Team $79) + checklist + popular badge | 9 | partial (no yearly price, segmented toggle) |
| 9 | `footer` (pricing) | `10:241` | duplicate footer | 16 | duplicate |
| 10 | `navigation-bar` (about) | `10:275` | duplicate navbar | 1 | duplicate |
| 11 | `hero-section` (about) | `10:288` | "Our Philosophy" eyebrow + "Built by engineers…" H2 + mission copy | — | **NO MATCH** (no About/Philosophy section in spec) |
| 12 | `stats-row` (about) | `10:292` | 4 company stats (2020 Founded / 200+ Customers / 12 Team / Series A) | 3 (stats portion) | partial (misplaced: about page, not home trusted-by) |
| 13 | `team-section` (about) | `10:305` | "Meet our small, focused team" + 4 profile cards | 13 | partial (no socials/badges) |
| 14 | `footer` (about) | `10:328` | duplicate footer | 16 | duplicate |
| 15 | `navigation-bar` (contact) | `10:362` | duplicate navbar | 1 | duplicate |
| 16 | `split-contact-section` (contact) | `10:375` | contact-info col (email/phone/address) + form col (name/email/message + submit) | 14 | partial (no company field, no map, no 3 office cards) |
| 17 | `footer` (contact) | `10:416` | duplicate footer | 16 | duplicate |
| — | `home-dark` / `pricing-dark` / `about-dark` / `contact-dark` | `13:7` / `13:117` / `13:302` / `13:391` | full dark-theme mirrors of pages 1–4 | — | **NO MATCH** (dark mode out of scope §1.2) |

### Spec §3 sections with NO Figma counterpart (Missing in Figma)

| Spec §3 # | Spec section | Figma status |
|---|---|---|
| 5 | Product Dashboard (KPIs, charts, table, donut, heatmap, activity, notifications, user-mgmt) | **absent** |
| 6 | Workflow / Process timeline | **absent** |
| 7 | Services cards | **absent** |
| 8 | Integrations (30+ logos, connection diagram, API viz) | **absent** |
| 10 | Testimonials cards | **absent** |
| 11 | Blog / News | **absent** |
| 12 | FAQ accordion | **absent** |
| 15 | Newsletter CTA | **absent** |
| — | `/dev/catalog` dev route | not expected in Figma (build-only) |

---

## f. Component Inventory

Every component/group pattern detected in Figma, mapped to `requirement.md` §2.4 library. "NEW COMPONENT" = no spec counterpart.

| Figma pattern | Detected via | Spec §2.4 mapping | Status |
|---|---|---|---|
| Primary button (solid `#3B82F6`, radius 12) | `button-primary` `EL-4cb0aea4` | primitives/Button | MATCH |
| Secondary/ghost button (white + border) | `button-secondary` (hero #10:27) | primitives/Button (variant=outlined) | MATCH |
| Icon button (theme-toggle) | `theme-toggle` `EL-85264d34` | primitives/IconButton | MATCH (usage NEW — theme switch not in spec) |
| Nav text links | `nav-items` TEXT | primitives/Link | MATCH |
| Logo group (mark + wordmark) | `logo-group` `EL-235879b0` | layout/Navbar piece | MATCH |
| Eyebrow label (UPPER, accent) | `EL-fec83418` / `EL-ae5a6dd5` | primitives/Eyebrow | MATCH |
| Section heading block | `EL-29764127` | primitives/SectionHeading | MATCH |
| Feature card (icon tile + title + desc) | `EL-058e6392` | marketing/FeatureCard | MATCH (3 only, spec wants 6–12) |
| Icon tile (tinted `#EFF6FF` + radius 8) | `EL-8afd5bc8` | — | NEW COMPONENT (`IconTile`) |
| Pricing card (tier + price + checklist + CTA) | `EL-faadd9f9` | marketing/PricingCard | MATCH |
| Popular badge (pill, UPPER) | `EL-86c487a0` / `#10:168` | primitives/Badge | MATCH |
| Pricing toggle (segmented Monthly/Annual) | `toggle-container` `#10:123` | — | NEW COMPONENT (`SegmentedToggle`) — spec says MUI `Switch` |
| Feature checklist row (check-circle + label) | `EL-12e2d7a9` | data-display/BadgeList (approx) | NEW COMPONENT pattern |
| Stat card (big value + label) | `stats-row` `EL-861f51b7` | data-display/StatCard | MATCH |
| Avatar (ellipse image fill) | `EL-0023f12d` (×4) | data-display/Avatar | MATCH |
| Team card (avatar + name + role) | `EL-af683436` | marketing/TeamCard | MATCH (missing socials + badges) |
| Contact info row (icon + label + value) | `EL-662650c3` | — | NEW COMPONENT (`InfoListItem`) |
| Text field (label + input box) | `EL-467ca15a` / `EL-b0cd2f61` | inputs/TextField | MATCH (3 fields, spec wants 4) |
| Textarea (multi-line message) | `#10:411` | inputs/TextField (multiline) | MATCH |
| Submit button (full-width accent) | `EL-f168d36f` | primitives/Button | MATCH |
| Divider line (horizontal stroke) | `LINE` `EL-13586792` | primitives/Divider | MATCH |
| Footer sitemap (cols + legal) | `EL-5d815065` | layout/Footer | MATCH (incomplete) |

### Spec §2.4 components with NO Figma counterpart (must be built from spec)

Search input, Dropdown, Mega-menu flyout, Notification popover, Profile dropdown, Modal/Dialog, Popover, Menu, Toast/Snackbar, Tabs, Stepper, Breadcrumbs, Pagination, Accordion, Progress, Skeleton, Spinner, Table, Timeline, EmptyState, all Charts (Line/Area/Bar/Donut/Sparkline/Gauge/Heatmap), HeroShell, SectionDivider(curved), Glass wrapper, TrustedByMarquee, BlogCard, FAQAccordion, NewsletterCTA, IntegrationLogo, ServiceCard, TestimonialCard.

---

## g. Asset Manifest

15 files exported to `src/assets/figma/` (PNG @2x scale, SVG vector).

| # | Filename | Type | Dimensions | Depicts | Used by section |
|---|---|---|---|---|---|
| 1 | `logo-mark-chart-network.svg` | svg | 14×14 | Nexus network/logo mark icon | Navbar + Footer (all pages) |
| 2 | `logo-atom-placeholder.svg` | svg | 18×18 | generic placeholder icon reused for every trusted-by logo + footer mark | Trusted-by logo strip, Footer brand |
| 3 | `icon-trending-up.svg` | svg | 24×24 | trending-up feature icon | Features card #1 |
| 4 | `icon-shield-check.svg` | svg | 24×24 | shield-check feature icon | Features card #2 |
| 5 | `icon-chart-network-feature.svg` | svg | 24×24 | chart-network feature icon | Features card #3 |
| 6 | `icon-check-circle.svg` | svg | 10×10 | check-circle (pricing checklist) | Pricing cards (all tiers) |
| 7 | `icon-mail.svg` | svg | 20×20 | mail icon | Contact info |
| 8 | `icon-phone-call.svg` | svg | 20×20 | phone icon | Contact info |
| 9 | `icon-map-pin.svg` | svg | 20×20 | map-pin icon | Contact info |
| 10 | `icon-sun.svg` | svg | 18×18 | sun (light theme toggle) | Navbar theme-toggle |
| 11 | `icon-moon.svg` | svg | 18×18 | moon (dark theme toggle) | Navbar theme-toggle (dark) |
| 12 | `avatar-marcus-chen.png` | png | 1024×1024 | Marcus Chen headshot | Team card #1 |
| 13 | `avatar-zarah-vance.png` | png | 1024×1024 | Zarah Vance headshot | Team card #2 |
| 14 | `avatar-liam-oconnor.png` | png | 1024×1024 | Liam O'Connor headshot | Team card #3 |
| 15 | `avatar-devon-brooks.png` | png | 1024×1024 | Devon Brooks headshot | Team card #4 |

> Note: the 6 trusted-by "logos" (Vercel, Stripe, Figma, Linear, Supabase, Datadog) all reuse the **same** generic `atom` SVG inside Figma — they are wordmarks with a placeholder icon, not real brand marks. Real brand logo assets will need to be sourced externally (recorded as a diff item).

---

## h. Routing Hint (Epic → Issue grouping for pm-agent)

Suggested Issue split. Frontend-only project (no `agent:backend` per spec §9.2). Group items so parallel streams don't touch the same files.

```
Epic: Nexus SaaS Website
├─ Issue 1  (agent:frontend)  Design-System Foundation
│                            - theme tokens (resolve color/typography mismatches),
│                              Glass wrapper, SectionDivider, primitives batch,
│                              /dev/catalog scaffold. (BLOCKER for all section Issues)
├─ Issue 2  (agent:frontend)  Section: Navbar            [needs §3#1 scope decision: simple vs mega-menu]
├─ Issue 3  (agent:frontend)  Section: Hero              [needs mockup / floating-cards decision]
├─ Issue 4  (agent:frontend)  Section: Trusted-by + Stats [merge logos + stats onto home]
├─ Issue 5  (agent:frontend)  Section: Features          [needs 6–12 card count decision]
├─ Issue 6  (agent:frontend)  Section: Product Dashboard [no Figma source — build from spec FR-05]
├─ Issue 7  (agent:frontend)  Section: Workflow          [no Figma source — build from spec FR-06]
├─ Issue 8  (agent:frontend)  Section: Services           [no Figma source — build from spec FR-07]
├─ Issue 9  (agent:frontend)  Section: Integrations       [no Figma source — build from spec FR-08]
├─ Issue 10 (agent:frontend)  Section: Pricing            [adapt segmented toggle vs switch]
├─ Issue 11 (agent:frontend)  Section: Testimonials       [no Figma source — build from spec FR-10]
├─ Issue 12 (agent:frontend)  Section: Blog                [no Figma source — build from spec FR-11]
├─ Issue 13 (agent:frontend)  Section: FAQ                 [no Figma source — build from spec FR-12]
├─ Issue 14 (agent:frontend)  Section: Team                [add socials + badges per spec]
├─ Issue 15 (agent:frontend)  Section: Contact             [add company field + map + 3 offices per spec]
├─ Issue 16 (agent:frontend)  Section: Newsletter CTA     [no Figma source — build from spec FR-15]
├─ Issue 17 (agent:frontend)  Section: Footer             [add socials + mini-newsletter + lang selector]
├─ Issue 18 (agent:frontend)  /dev/catalog                [after all components land]
├─ Issue 19 (agent:tester)     Playwright E2E + visual (1920px screenshots, AC-01..AC-10)
├─ Issue 20 (agent:code-reviewer) PR review loop (≤3× per fail)
└─ Issue 21 (agent:devops)     CI/build (Vite, tsc --noEmit, ESLint/Prettier)
```

**Parallel-safe groups** (no shared files):
- Stream A (after Issue 1): Issues 2, 3, 4, 5, 10, 14, 15, 17 — these have Figma source.
- Stream B (after Issue 1): Issues 6, 7, 8, 9, 11, 12, 13, 16 — spec-only, no Figma source, fully independent.
- Issues 18, 19, 20, 21 run last (depend on all sections).

---

## i. Diff vs `requirement.md`

See the 4-category diff delivered to pm-agent in the hand-off message (this file is the raw extract; the diff is presented separately for user confirmation). All findings above are cross-referenced by Figma node name + node-id + spec section/token so the user can confirm each item.
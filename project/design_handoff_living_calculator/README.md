# Handoff: Equitable Cost Calculator — Living Calculator UI

## Overview
The **Equitable Cost Calculator (ECC)** is a data-backed affordability website for legislators, journalists, and nonprofits. It computes what it actually costs a household to live in each U.S. state given real composition (adults, kids by individual age, vehicles, insurance, debts), surfaces the gap between that figure and the state's median income, and offers a 30-minute booking flow into Google Calendar / Google Meet.

This handoff covers a refreshed, **living/interactive** version of the front-end UI — same calculation engine, same editorial newspaper aesthetic that already lives in `src/` of the production Next.js codebase, but with sharper interaction polish:

- A focused **prototype HTML file** (`Equitable Cost Calculator.html`) demonstrating final look + behavior
- Pulse-fade animation on the bottom-line stats whenever inputs change
- Hand-rolled SVG bar + donut charts (drop-in replacement for Recharts if desired — or keep Recharts; both work)
- Live "Tweaks" panel for quickly auditing accent colors / chart layout / headline mode (prototype-only, **do not ship**)
- A simulated booking modal with the exact same form contract as `/api/schedule`

## About the Design Files

The files in this bundle are **design references created in HTML** — prototypes showing intended look and behavior, not production code to copy directly. The target codebase already exists (Next.js 14 App-router-style pages, React 18, Recharts, Notion + Google Calendar APIs). The task is to **port any new visual or interaction patterns from these references into the existing Next.js codebase**, using its established files (`src/pages/index.js`, `src/components/Calculator.js`, `src/components/BookingModal.js`, `src/lib/calculate.js`, `src/lib/data.js`, `src/styles/globals.css`).

The prototype intentionally mirrors the structure of the real app so the diff is small. Most of the calculation engine and state data are byte-identical copies of `src/lib/`.

## Fidelity

**High-fidelity.** Final colors, typography, spacing, and interactions. Every figure is wired to the real calculation engine using the production data layer. Recreate pixel-perfectly in the existing Next.js project.

## Screens / Views

The prototype is a single long-scroll page with one modal overlay. Numbered sections (§ 01 … § 07) follow the editorial rhythm already in use.

### 1. Sticky Nav (top of every screen)
- **Layout**: 16px vertical / 28px horizontal, `border-bottom: 1px solid #1a1612`, `background: #f4ede0`, sticky with `z-index: 50`
- **Left**: ECC wordmark — Playfair Display 700, 20px, letter-spacing `-0.01em`. The `·` character is italic-400 to break the word
- **Right**: 3 links + 1 button, gap 24px, vertically centered
  - `Methodology`, `Who It's For` — Inter 600, 11px, letter-spacing `0.18em`, uppercase, opacity 0.75
  - **Book a Session** button — Inter 700, 11px tracking `0.18em` uppercase, 8/16 padding, fill `#1a1612` (`ink`), text `#f4ede0` (`paper`), no border

### 2. Masthead (§ — unnumbered)
- **Layout**: `border-bottom: 3px double #1a1612`, padding-bottom 24px, margin-bottom 32px
- **Eyebrow row**: flex, justify-between, two pieces of metadata — left: full date string (`Saturday, May 2, 2026`); right: "Real Families · Real Numbers · Every Age". Both Inter 600, 10px, tracking `0.3em` uppercase. Right side opacity 0.6
- **Headline (h1)**: Playfair Display 700, `clamp(38px, 5.5vw, 72px)`, line-height 0.95, tracking `-0.025em`. Default copy: `The Equitable Cost Calculator` — the word `Calculator` runs in Playfair italic-400. (Punchy alt headline: `What it actually costs to live.` — same italic split on `costs`.)
- **Dek**: Georgia italic, 17px, line-height 1.5, max-width 780px, opacity 0.85

### 3. Quick Facts Bar (§ — unnumbered)
- **Layout**: `background: #ebe1cd` (`cream`), `1px solid ink`, padding 20/24, margin-bottom 32. Auto-fit grid, min column 200px, gap 20px
- **Each fact**: oversized stat number — Playfair 700, 32px, line-height 1, color rotates through accents (`rust`, `wine`, `ochre`, `forest`). Below: Georgia italic 11px, opacity 0.75, marginTop 4px
- Four facts, in order:
  1. `$15,474` (rust) — "Per-capita U.S. healthcare spending, 2024 (CMS NHE)"
  2. `17.7%` (wine) — "Adults with medical debt in South Dakota — highest in the nation (KFF)"
  3. `41 + DC` (ochre) — "States where infant childcare exceeds public-college tuition (CCAoA)"
  4. `$767` (forest) — "Average new car payment, Q4 2025 (Experian)"

### 4. Quick-Start Presets (§ unnumbered, label-only)
- 11 buttons, `flex-wrap` with `gap: 8px`, each Inter 600, 11px tracking `0.1em` uppercase, padding 8/12, `1px solid ink` on `paper` background
- Pressing any preset bulk-sets `adults`, `isSingleParent`, `kids[]`, `vehicles`, `drivingTeens` (see `src/calculate.js → PRESETS`)

### 5. Household Inputs (§ 01)
- **Container**: `background: cream`, `1px solid ink`, padding 24, margin-bottom 32
- **Top row** — auto-fit grid (min 180px col, gap 14): State, Adults, Single Parent?, Housing, Insurance
- **Children block** — children rendered as chip tokens: each chip is `1px solid ink` on `paper`, padding 6/10, contains "Child N" label + age `<input type="number" min=0 max=17>` + remove × button (color `wine`). "+ Add Child" button at the end of the row. A footer line beneath summarizes `Child 1: age 4 (preschool) · …` in Georgia italic 11px opacity 0.7
- **Bottom row** — same auto-fit grid: Vehicles, Newer Vehicles?, Driving Teens, Student Loans /mo, Credit Card /mo, Other Debt /mo
- **Field input style**: Inter 13px, padding 8/10, `1px solid ink`, white-on-paper background. Focus border switches to `var(--accent-rust)`
- **Field label style**: Inter 600, 10px, tracking `0.16em` uppercase, opacity 0.7, marginBottom 6, block

### 6. The Bottom Line (§ 02)
- **Layout**: auto-fit grid, min 220px col, gap 12. Five `StatCard`s
- **StatCard component**: `1px solid ink` on `paper`, 18/20 padding
  - Label: Inter 10px tracking `0.18em` uppercase, opacity 0.6, marginBottom 6
  - Value: Playfair 700, 32px, line-height 1, color = accent (passed in)
  - Sublabel: Inter italic 11px opacity 0.7, marginTop 6
- **Cards in order**: Annual Income Required (rust), Monthly Total (wine), State Median Income (ink default), Income Surplus/Shortfall (forest if positive, wine if negative), Hourly Wage Equivalent (ink)
- **Pulse animation**: when `result.grossIncomeNeeded` changes, re-key the row with an incrementing counter so it re-runs the `.fade-in` keyframe (`@keyframes fadeIn` — opacity 0→1, translateY 8→0 over 0.5s ease-out)

### 7. Where Every Dollar Goes (§ 03)
- **Layout**: 2-column grid `minmax(0, 1.2fr) minmax(0, 1fr)`, gap 20
- **Left card** — horizontal bar chart, hand-rolled SVG (see `src/charts.jsx`). Rows: Inter 11px label on left, colored bar in middle, Playfair 700 12px formatted dollar amount on right. Each row 28px tall, 4px vertical padding inside bar. Filtered to non-zero categories
- **Right card** — donut chart, 320×320 SVG. Outer radius 0.42×size, inner 0.24×size. Center label: "Monthly" (Playfair italic 11px tracking `0.18em` uppercase opacity 0.55) over the total dollar amount (Playfair 700, 20px). Legend on the right: 12px swatch + name + percentage in tabular-nums

### 8. The Children — One by One (§ 04, conditional on `kids.length > 0`)
- Table inside `1px solid ink` `paper`, 20px padding, with `overflow-x: auto`
- Header row: `border-bottom: 2px solid ink`. Headers Inter 600, 10px tracking `0.1em` uppercase. Right-align last 3 columns
- Body rows: `border-bottom: 1px dashed ink @ 33% alpha`. Age cell uses Playfair 700 15px (highlighting). Stage column Georgia italic
- Driving-teen row (conditional): `background: cream`, italic "+ Driving teen surcharge" caption spanning first 3 cols
- Footnote: Georgia italic 12px opacity 0.75 — explains teens (~$1,560/mo) vs infants (~$595/mo)

### 9. Single-Parent Reality Callout (§ — unnumbered, conditional on `isSingleParent && kids.length >= 3`)
- `border-left: 4px solid wine`, `background: cream`, padding 20/24
- Heading: Playfair 700, 20px — "The single-parent reality."
- Body: Georgia 15px, line-height 1.7, names the state, kid count, ages, gross-income-needed, median income, surplus/shortfall, and the 12% surcharge

### 10. CTA Banner (§ — unnumbered)
- `background: ink`, `color: paper`, padding 32, text-align center
- Eyebrow: Inter 10px tracking `0.3em` uppercase opacity 0.7
- Title: Playfair 700, 32px, line-height 1.1
- Body: Georgia italic 15px, max-width 560px
- Button: Inter 700 12px tracking `0.18em` uppercase, 14/28 padding, `paper` background `ink` text

### 11. For Each Audience (§ 06)
- 3-card auto-fit grid (min 280px), each card `1px solid ink` on `paper`, padding 24, flex-column with space-between
- Card title Playfair 700 24px; copy Georgia italic 13.5px line-height 1.65 opacity 0.85; "Book a session →" outline-button at the bottom (Inter 700 11px tracking `0.18em`)

### 12. Methodology — At a Glance (§ 07)
- Auto-fit grid (min 220px), gap 16. Each item: `border-left: 2px solid rust`, padding-left 14
- Item title Playfair 700, 17px; explainer Georgia italic 13px opacity 0.8
- Eight items: MIT Living Wage, USDA Children, HHS-ACF Childcare, Peterson-KFF, Experian, ValuePenguin, CMS NHE, BLS CES

### 13. Footer
- `border-top: 3px double ink`, padding-top 20, marginTop 40
- 4-column auto-fit grid (min 200px). Last column right-aligned
- Headers: Inter 600 10px tracking `0.22em` uppercase, marginBottom 8

### 14. Booking Modal (overlay)
- **Backdrop**: `position: fixed`, `inset: 0`, `background: rgba(26,22,18,0.7)`, z-index 1000, flex-center, 20px padding
- **Card**: `background: paper`, `2px solid ink`, max-width 560, max-height 90vh, padding 32, scrolls overflow
- **Header row**: flex space-between. Left: eyebrow ("Schedule a Walkthrough" / "Confirmed") above headline Playfair 700 28px ("Book a 30-min session" / "You're booked.")
- **Form**: stacked label + input (each input marginBottom 14). Fields: I am a… (select), Name, Email, Organization, Pick a time (select populated from `GET /api/schedule`), Notes (textarea rows=3). Submit button: full-width, ink/paper, Inter 700 12px tracking `0.18em` uppercase
- **Confirmed state**: copy paragraph + Google Meet link in a cream callout + "Done" / "View Calendar Event" button. Use the real `meetUrl` and `eventUrl` returned from `POST /api/schedule`
- Close on backdrop click and on `×` button (top-right, no border, 24px)

## Interactions & Behavior

- **All inputs are reactive**: useMemo recomputes the budget on every state change. No "Calculate" button
- **Pulse on results change**: bottom-line stats re-mount via `key={pulse}` whenever `grossIncomeNeeded` changes → 500ms fadeIn keyframe
- **Presets**: clicking a preset replaces all family-shape state in one render
- **Children chips**: clamped 0–17, max 8 children, min 0 (remove buttons enforce floor)
- **Vehicles min 0 max 5**, **drivingTeens min 0 max 4** — enforce on input
- **Conditional sections**: `§ 04 The Children` hidden when `kids.length === 0`. Single-parent callout hidden unless `isSingleParent && kids.length >= 3`. Transportation Detail hidden when `vehicles === 0`
- **Booking flow**: on open, hit `GET /api/schedule` → populate slots; auto-select first slot. Submit → `POST /api/schedule` → on success swap to confirmed view. On failure, render error band (cream bg, wine border)
- **Snapshot logging**: should fire `POST /api/snapshot` with `{ stateKey, adults, kids, grossIncomeNeeded, monthly.total, audience }` after a debounce (e.g. 2s of input idle) — current production code already supports this; wire it from `Calculator.js`

## State Management

`Calculator.js` owns all calculator state (matches existing prod):

```js
stateKey: 'CA' | 'NY' | … (default 'CA')
adults: number (default 1)
isSingleParent: boolean (default true)
kids: number[]   // each age 0–17, default [1, 4, 9]
insurance: 'employer' | 'marketplace' | 'medicaid' | 'uninsured' (default 'marketplace')
housingType: 'rent' | 'own' (default 'rent')
vehicles: number (default 1)
hasNewCar: boolean (default false)
drivingTeens: number (default 0)
studentLoanMonthly: number (default 0)
creditCardMonthly: number (default 0)
otherDebtMonthly: number (default 0)
```

`pages/index.js` owns booking state (`bookingOpen`, `defaultAudience`).
`BookingModal.js` owns its own form fields + the slot list fetched from `/api/schedule`.

Data fetching:
- `GET /api/insights` → live Notion-backed dataset (used to override `STATE_DATA` if newer)
- `GET /api/schedule` → `{ slots: [{ iso, label }] }`
- `POST /api/schedule` → `{ meetUrl, eventUrl }`
- `POST /api/snapshot` → `{ ok: true }`

## Design Tokens

```js
// src/lib/data.js — already exported as COLORS
{
  ink:    '#1a1612',
  paper:  '#f4ede0',
  cream:  '#ebe1cd',
  rust:   '#b04a2f',
  ochre:  '#c9893d',
  forest: '#2d4a3a',
  sage:   '#8a9a7e',
  wine:   '#722f3e',
  navy:   '#1f3a5f',
  plum:   '#5a3d5c',
  brick:  '#8e3a2a',
  moss:   '#6b7a4a',
}
```

**Type stack**:
- Display: `"Playfair Display", Georgia, serif` — 700 weight for headlines, italic 400 for the accented word
- Body italic: `Georgia, serif` — used for all italic body / descriptions / sublabels
- UI / sans: `Inter, -apple-system, BlinkMacSystemFont, sans-serif` — 400/500/600/700

**Type scale** (commonly used):
- Hero h1: `clamp(38px, 5.5vw, 72px)` / 0.95 / `-0.025em`
- Section h2 (Playfair): 32px / 1.05 / `-0.02em`
- Card title (Playfair): 24px / 1.1
- Stat number: 32px Playfair 700
- Body italic: 15–17px Georgia / 1.5–1.75
- Field label / eyebrow: 10–11px Inter 600, tracking `0.16–0.3em`, uppercase

**Spacing**: 6, 8, 10, 14, 20, 24, 28, 32, 40, 48 px (no formal scale — match what's already in JSX)

**Borders**: `1px solid ink` is the default container border. Section dividers use `2px solid ink` for nav-rule and `3px double ink` for masthead/footer. Dashed table rows use `1px dashed ink33` (alpha)

**Radii**: zero. The whole system is square-cornered. **Don't add border-radius**

**Shadows**: none. Editorial type and rules carry the visual weight

**Background grain**: `radial-gradient(ink08 1px, transparent 1px)` at `24px 24px` on the body — present on every page

## Animations

- `@keyframes fadeIn { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: translateY(0) } }` — 0.5s ease-out
- `.fade-in` class consumes that keyframe; bottom-line stat row + booking confirmation use it
- Modal backdrop also fades in
- No other motion. Hover state on every button is `opacity: 0.85` over 0.15s ease (already in `globals.css`)

## Assets

None binary. All visuals are CSS / SVG / type. No icons in the spec — the existing app uses `lucide-react` but the prototype intentionally avoids icons (the editorial rhythm doesn't need them). If a developer wants chevrons or arrows, prefer Unicode `→` `←` to match the existing buttons.

## Files in this Bundle

- `Equitable Cost Calculator.html` — the HTML prototype (open in any browser)
- `src/data.js` — copy of `src/lib/data.js` from the production codebase (state data, child cost tables, healthcare benchmarks, COLORS, helpers)
- `src/calculate.js` — copy of `src/lib/calculate.js` (the pure calculation engine + PRESETS)
- `src/charts.jsx` — hand-rolled SVG bar + donut. **Drop-in alternative to Recharts** if the team wants to remove that dep; otherwise ignore and keep the existing Recharts setup in `src/components/Calculator.js`
- `src/calculator.jsx` — full Calculator component with all 11 sections wired up
- `src/booking.jsx` — Booking modal (simulated `/api/schedule`)
- `src/app.jsx` — page shell (nav, masthead, quick facts, audiences, methodology teaser, footer)
- `src/tweaks-ui.jsx` + `tweaks-panel.jsx` — **prototype-only** Tweaks panel. Do **not** ship to production — strip on import
- `original-source/` — verbatim copy of the production Next.js files this prototype was derived from, for diffing

## Recommended Implementation Path (for Claude Code)

1. **Diff `original-source/src/components/Calculator.js` against `src/calculator.jsx`** — the new file shows the pulse-fade pattern, conditional `vizMode` plumbing, and otherwise mirrors prod
2. **Decide on charting**: keep Recharts (lower diff) or swap to `src/charts.jsx` (zero deps, lighter bundle, matches the prototype's tighter typographic alignment)
3. **Port the pulse-fade**: `key={pulse}` + `useEffect` that increments `pulse` on `result.grossIncomeNeeded` change. Add `.fade-in` to `globals.css` if not already present (it is)
4. **Add the Methodology — At a Glance teaser** (§ 07) to `pages/index.js` — currently lives only on `/methodology`
5. **Punchy headline as a feature flag** (optional): wire `tweaks.headlineMode` to a real env var or A/B flag if marketing wants to test
6. **Keep the existing API routes as-is** — `/api/schedule`, `/api/insights`, `/api/snapshot` are already in good shape per the README
7. **Strip Tweaks before shipping**: delete `tweaks-panel.jsx`, `src/tweaks-ui.jsx`, the `<TweaksUI>` mount, and the `TWEAK_DEFAULTS` block

## What This Prototype Deliberately Does NOT Cover

- **Methodology page** (`/methodology`) — already complete in production, no changes needed
- **Audiences page** (`/audiences`) — same; already complete
- **Snapshot debounce** — production code already implements this in `Calculator.js`. Just make sure the new pulse-fade doesn't trigger a snapshot on every keystroke
- **A11y audit** — both prod and prototype need a sweep: `aria-label` on icon-buttons (×, +), `aria-live="polite"` on the bottom-line region, focus-visible outlines that respect the rust accent, full keyboard reachability of presets

---

Built by AI_Flow OS · Riverside County, CA · "Less pitch. More product."

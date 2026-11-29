# PULSE+

A personal fitness tracking web app: a marketing landing page (`/`) and a
frosted-glass training dashboard (`/dashboard`). Next.js 14 App Router,
TypeScript (strict), Tailwind with CSS-variable design tokens, Recharts,
Framer Motion and lucide-react.

| Landing | Dashboard |
|---|---|
| ![Landing, desktop](screenshots/landing-desktop.png) | ![Dashboard, desktop](screenshots/dashboard-desktop.png) |
| ![Landing, mobile](screenshots/landing-mobile.png) | ![Dashboard, mobile](screenshots/dashboard-mobile.png) |

Dark mode: [`screenshots/dashboard-desktop-dark.png`](screenshots/dashboard-desktop-dark.png).
Full-page and tablet captures are in [`screenshots/`](screenshots/).

## Getting started

```bash
npm install
npm run dev            # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint (next/core-web-vitals + TypeScript) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run shots` | Screenshots both pages at 1440, 1024 and 390 px into `screenshots/` and reports console errors (needs a running server on :3100) |
| `npm run preview` / `npm run deploy` | Build for Cloudflare Workers with OpenNext and preview locally / deploy |

## Project structure

```
app/
  layout.tsx              fonts (Inter + Inter Tight via next/font), theme bootstrap script
  globals.css             design tokens (light + dark), glass recipes, hero geometry
  page.tsx                landing
  dashboard/
    layout.tsx            backdrop, browser bar, sidebar, glass window, mobile nav
    page.tsx              overview (inspo 1)
    activity|schedule|nutrition|profile|settings/   sidebar destinations
components/
  landing/                navbar, hero (+backdrop, cards), programs, how-it-works,
                          dashboard preview, testimonials, CTA + footer
  dashboard/              KPI cards + mini viz, activity chart, workout card, diet plan,
                          profile panel, calendar, scheduled list, sidebar, browser bar
  ui/                     buttons, logo, count-up, theme switch, select menu, motion provider
lib/
  types.ts                domain types the UI renders
  mock-data.ts            demo data
  services/health.ts      data-source seam (see below)
  services/content.ts     landing copy
DESIGN_SPEC.md            measurements, tokens, type scale, glass recipe, component map
```

## Plugging in real health data

Components never import mock data directly. They receive `DashboardData`
(`lib/types.ts`) from `getDashboardData()` in `lib/services/health.ts`, which
asks a `HealthDataSource`:

```ts
export interface HealthDataSource {
  getDashboard(today: Date): Promise<DashboardData>;
}
```

To connect a wearable or health platform:

1. Write a class that implements `HealthDataSource`. Call your API or vendor SDK
   and map its payloads onto `KpiMetric`, `ActivityPoint`, `TrainingLog` and so
   on. Keep vendor field names inside the adapter.
2. Return it from `getHealthDataSource()`, for example when
   `process.env.HEALTH_API_URL` is set.
3. The service module is `server-only`, so tokens and API keys never reach the
   browser. Pages are rendered dynamically, so each request gets fresh data.

## Design system

All colours, radii, shadows, blur values and type sizes are tokens: CSS
variables in `app/globals.css`, exposed to Tailwind in `tailwind.config.ts`.
Light and dark themes swap variables under `.dark`. The theme switch (sidebar
foot, or the header on mobile) stores the choice in `localStorage`, and an
inline script applies it before first paint. `DESIGN_SPEC.md` documents where
each value came from.

## Design decisions and deviations from the inspiration

- **Brand, people and copy are original.** PULSE+ replaces the inspo brands.
  Every person and food photo is from Unsplash (Unsplash License). The hero
  athlete, workout runner and food bowls were cut out locally with `rembg`.
- **Accessible accents.** The inspo's orange (#F47C2C) and green fail WCAG AA
  for text. Numerals use darker `*-ink` shades (≥ 4.5:1), and fills behind white
  icons use `orange-strong` / fixed `fill-*` tokens (≥ 3:1) that keep the same
  value in both themes. The active diet card keeps the solid orange from the
  inspo but uses dark text (6.6:1) instead of white (2.7:1).
- **Calendar status is not colour-only.** It has a legend, plus per-day
  `aria-label`s ("Monday 17 November, workout completed").
- **Activity chart.** The inspo labels the dropdown "Weekly" while showing
  months, so here the dropdown actually switches between a weekly and a
  monthly series. It has one series, so no legend box, and one direct label
  (the peak pill). Hover shows a crosshair and tooltip.
- **Navigation labels.** Landing links point to sections that exist (Programs,
  Coaching, The app, Stories, About) instead of the inspo's "Nutrition" and
  "Blog", which would have had nowhere to go. "Watch video" became "Watch the
  tour" and jumps to the how-it-works section, because there is no film to play.
- **Browser bar.** Back, forward, reload and share work. The tab controls
  copied from the inspo are decorative and hidden from assistive technology.
- **Sidebar.** All six icons are real routes. The inspo's chart, calendar, pie,
  people and settings icons map to Activity, Schedule, Nutrition, Profile and
  Settings.
- **Responsive.** The hero's layered composition applies from 1280 px. Below
  that it stacks (athlete under the headline, cards in a grid). The dashboard's
  dark column moves under the main column below 1280 px, and below 768 px the
  sidebar becomes a bottom tab bar.
- **Performance.** Framer Motion loads only on the landing page, through
  `LazyMotion`. The dashboard's mini charts animate with CSS, and Recharts loads
  lazily behind a skeleton. The hero athlete (the LCP image) is never hidden
  behind a JavaScript fade.

## Quality checks

- `tsc --noEmit`: 0 errors. `next lint`: 0 warnings. Production pages log
  no console errors at any of the three widths (`npm run shots`).
- Lighthouse (local production build): Accessibility, Best Practices and SEO
  score **100** on both pages. Performance was 87 (landing) and 72 (dashboard)
  on desktop, measured on a machine running several other servers. Simulated
  mobile throttling scaled that background load into high Total Blocking Time,
  so measure again on the deployed URL.

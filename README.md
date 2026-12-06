# PULSE+

**Live:** [pulse.sahelyon.com](https://pulse.sahelyon.com)

A personal fitness tracking web app: a marketing landing page (`/`) and a
frosted-glass training dashboard (`/dashboard`). Next.js 15 App Router (React 19),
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

## Deployment

The site runs on Cloudflare Workers through the
[OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare), so the
dashboard keeps server rendering and `next/image` optimisation (Cloudflare
Images binding). Configuration lives in `wrangler.jsonc` (Worker `pulse-plus`,
custom domain `pulse.sahelyon.com`) and `open-next.config.ts`.

```bash
npx wrangler login     # once
npm run preview        # build and run the Worker locally in workerd
npm run deploy         # build and deploy to pulse.sahelyon.com
```

OpenNext requires Next.js 15.5 or later, which is why the project uses Next 15
rather than 14.

## Project structure

```
app/
  layout.tsx              fonts (Inter + Inter Tight via next/font), theme bootstrap script
  globals.css             design tokens (light + dark), glass recipes, hero geometry
  page.tsx                landing
  dashboard/
    layout.tsx            app shell: sticky rail, tinted background, mobile tab bar, toasts
    page.tsx              overview (inspo 1)
    activity|schedule|nutrition|profile|settings/   sidebar destinations
components/
  landing/                navbar, hero (+backdrop, cards), programs, how-it-works,
                          dashboard preview, testimonials, CTA + footer
  dashboard/              KPI cards + mini viz, activity chart, workout card, diet plan,
                          profile panel, calendar, scheduled list, sidebar, and one
                          component per detail page (planner, plan detail, editor…)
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

## Dashboard pages and interactions

| Page | What you can do |
|---|---|
| Overview | KPI cards open their detail page; pick today's diet plan; scheduled classes open in Schedule |
| Activity | Weekly/monthly goal chart, week summary, heart-rate zones, filterable workout log with expandable details |
| Schedule | Pick any day for its agenda (completed, missed, booked); move a missed session; book or cancel classes |
| Nutrition | Choose the plan, see macros, tick off meals (calorie bar updates), track water by the glass |
| Profile | Edit measurements with validation, BMI scale, weekly goal ring, personal records |
| Settings | Theme, animations on/off, metric/imperial units, notification switches, connect devices, reset demo data |

Across every page:

- **Search:** press `/` anywhere, then use the arrow keys and Enter. Results go
  straight to a workout, class or meal plan.
- **Notifications:** the bell opens a popover. You can mark items as read.
- **Confirmations:** actions confirm with toasts.

![Schedule](screenshots/dashboard-schedule-booked.png)

Motion is CSS only on the dashboard (`globals.css`, "Motion system"):

- Staggered page entrances, and an active marker that slides in the sidebar and
  bottom nav.
- Sliding segmented controls, spring switches, smooth expanding rows, calendar
  month slides, and a crossfade when the theme changes (View Transitions API).

It all turns off with the OS reduced-motion setting or Settings → Animations →
Off. Bookings, meals, water, goals and preferences are kept in `localStorage`
through `lib/use-preference.ts` until a real API replaces them.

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
- **A real app, not a mock-up.** The inspo frames the dashboard as a
  visionOS window floating over a room, with fake browser chrome. That reads as
  a product screenshot, so the live dashboard keeps the inspo's cards, glass
  and palette but fills the browser: a sticky rail, a softly tinted background,
  and the dark profile column as a sticky card. The landing page's preview
  image is a real capture of it.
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
- Lighthouse on https://pulse.sahelyon.com: Accessibility, Best Practices and
  SEO score **100** on both pages. Performance scored 82 (landing) and 67
  (dashboard) on desktop, and about 60 on mobile. That misses the 90 target,
  mainly because of Total Blocking Time. The runs were on a machine with
  several other servers loading the CPU (load average about 4), which
  simulated mobile throttling inflates, so confirm with PageSpeed Insights.
  The next levers are moving the remaining hero animation to CSS and serving
  the dashboard's calendar and diet plan as server components with smaller
  client islands.

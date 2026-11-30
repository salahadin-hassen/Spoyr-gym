# PULSE+ — Design Spec

Measurements are estimated from the two inspiration images and normalised to a
**1440 px** desktop canvas. Inspo 1 (dashboard) was measured on a 1024 px frame
(×1.40 scale). Inspo 2 (landing) was measured on a 652 px-wide card (×2.21 scale).
Every value below has a matching token in `app/globals.css` (CSS variables) and
`tailwind.config.ts`. Components use those tokens, not raw values.

---

## 1. Landing (inspo 2: "Stronger Together")

### Grid & layout
| Item | Inspo (px) | 1440 target | Token |
|---|---|---|---|
| Page gutter (left/right) | 16 | 32 desktop / 16 mobile | `--gutter` |
| Content max width | full card | 1376 (1440 − 2×32) | `max-w-shell` |
| Navbar height | 32 | 72 | `h-nav` |
| Headline cap height | ~72 per line | 168 font-size, 0.86 line-height | `text-mega` |
| Headline line width ("STRONGER") | 380 / 652 = 58% | ≈ 840 | — |
| Bottom card row top | 85% of hero | hero bottom − 32 | — |
| Glass card radius | 8 | 20 | `rounded-card` |
| Pill button radius | full | full | `rounded-full` |
| Glass card padding | 10 | 20–24 | `p-card` |

Hero composition (z-order back → front):
1. Electric-blue radial gradient field
2. Light streaks (diagonal, low alpha) + 2 concentric glow rings centred on the athlete
3. Headline "STRONGER / TOGETHER", centred, white at 88% opacity
4. Athlete cutout, horizontally centred, feet cropped by the card row; head and shoulders
   cover the upper half of line 2
5. Side copy (play button on the left at 58% height, value prop + CTA on the right at 52%)
6. Floating cards: members (left), progress (centre, white), trainer (right)

### Colour tokens
| Token | Hex / value | Use |
|---|---|---|
| `--blue-900` | `#041A5C` | deepest edge vignette |
| `--blue-800` | `#062A8C` | gradient end |
| `--blue-600` | `#0A3DFF` | gradient core |
| `--blue-500` | `#2F6BFF` | primary CTA pill fill |
| `--blue-300` | `#8DB2FF` | ring stroke, light streaks |
| `--glass-blue` | `rgba(255,255,255,0.10)` | floating glass cards |
| `--glass-blue-border` | `rgba(255,255,255,0.22)` | card hairline |
| `--ink-on-blue` | `#FFFFFF` | primary text on blue |
| `--ink-on-blue-2` | `rgba(255,255,255,0.78)` | secondary text on blue (AA on `#0A3DFF`) |
| `--paper` | `#FFFFFF` | progress card |
| `--ink` | `#0B1530` | text on white |

### Typography
| Role | Face | Size / line-height | Weight | Tracking |
|---|---|---|---|---|
| Mega display | Inter Tight | 168 / 0.86 (clamp 64–168) | 800 | −0.035em |
| H1 (section) | Inter Tight | 56 / 1.0 | 800 | −0.03em |
| H2 | Inter Tight | 36 / 1.1 | 700 | −0.02em |
| H3 | Inter | 20 / 1.3 | 600 | −0.01em |
| H4 | Inter | 16 / 1.35 | 600 | 0 |
| Body | Inter | 15 / 1.55 | 400 | 0 |
| Caption | Inter | 12 / 1.4 | 500 | 0 |
| Stat numeral | Inter Tight | 28–34 / 1 | 700 | −0.02em, tabular-nums |

### Glass recipe (on blue)
```
background: rgba(255,255,255,0.10)
backdrop-filter: blur(18px) saturate(140%)
border: 1px solid rgba(255,255,255,0.22)
box-shadow: inset 0 1px 0 rgba(255,255,255,0.25), 0 20px 40px -12px rgba(2,10,60,0.45)
```

### Component inventory → region
| Component | Region in inspo 2 |
|---|---|
| `Navbar` | top strip: logo L, 5 links centre, Contact pill + round menu R |
| `HeroHeadline` | upper-centre, two lines |
| `HeroAthlete` | centre column, from headline line 1 down past the card row |
| `WatchVideo` | left, ~58% height |
| `HeroValueProp` + CTA | right, ~52% height |
| `MembersCard` | bottom-left glass card |
| `ProgressCard` | bottom-centre white card, overlapping the athlete's legs |
| `TrainerCard` | bottom-right glass card |
| Below the fold (new) | Programs, How it works, Dashboard preview, Testimonials, CTA band, Footer |

---

## 2. Dashboard (inspo 1: frosted visionOS window)

### Grid & layout (1440 × 900 viewport)
| Item | Inspo (px @1024) | 1440 target | Token |
|---|---|---|---|
| Floating sidebar width | 50 | 72 | `w-rail` |
| Sidebar radius | 25 (pill) | 36 | `rounded-rail` |
| Sidebar → window gap | 26 | 24 | — |
| Browser bar | 565 × 40 | 600 × 52, radius full | `h-browser` |
| Window radius | 22 | 32 | `rounded-window` |
| Window inner padding | 16 | 24 | `p-window` |
| Column split | 600 : 255 | 70% : 30% (`1fr 400px`) | `grid-cols-dash` |
| KPI card | 138 × 110, gap 8 | ~200 × 152, gap 16 | `rounded-card` (20) |
| KPI icon badge | 18 circle | 28 circle | — |
| Chart card : workout card | 358 : 210 | 1.7fr : 1fr | — |
| Diet card height | 95 | 128 | — |
| Calendar cell | 28 | 40 | — |
| Scheduled row | 60 tall | 80 tall, radius 16 | `rounded-tile` |
| Card padding | 10 | 20 | `p-card` |

### Colour tokens
| Token | Light | Dark | Use |
|---|---|---|---|
| `--orange` | `#F47C2C` | `#FF8A3D` | primary accent, active nav, chart stroke, today |
| `--orange-soft` | `#FDE5D3` | `rgba(255,138,61,0.18)` | tooltip pill fill, Day pill |
| `--heart` | `#E5396E` | `#FF5C8A` | heart-rate accent, missed day |
| `--steps` | `#3DAA4E` | `#5BCB6B` | steps accent, completed day |
| `--sleep` | `#2B59D9` | `#6E93FF` | sleep accent |
| `--card` | `rgba(255,255,255,0.94)` | `rgba(34,36,42,0.78)` | KPI, chart, diet cards |
| `--window` | `rgba(255,255,255,0.22)` | `rgba(20,22,28,0.45)` | main frosted window |
| `--window-border` | `rgba(255,255,255,0.55)` | `rgba(255,255,255,0.14)` | window hairline |
| `--panel` | `rgba(38,40,46,0.55)` | `rgba(10,11,14,0.55)` | right profile column (darker glass) |
| `--ink` | `#16181D` | `#F4F5F7` | primary text |
| `--ink-2` | `#5B606B` | `#A9AEB8` | secondary text (AA on `--card`) |
| `--ink-3` | `#8A8F99` | `#7D828C` | axis ticks, captions (decorative only) |
| `--on-panel` | `#FFFFFF` | `#FFFFFF` | text on the dark column |
| `--on-panel-2` | `rgba(255,255,255,0.72)` | same | secondary text on the dark column |

### Typography (dashboard)
| Role | Size / lh | Weight |
|---|---|---|
| Greeting | 30 / 1.15 (Inter Tight) | 500 + 700 for the name |
| Card title | 15 / 1.3 | 600 |
| KPI value | 26 / 1 Inter Tight, tabular | 700, unit 13 / 500 |
| Section title ("Diet Plan", "Scheduled") | 20 / 1.2 | 600 |
| Body / description | 13 / 1.45 | 400 |
| Caption / axis | 11–12 / 1.3 | 500 |

### Elevation & glass recipe
```
Window   : bg var(--window); backdrop-filter: blur(40px) saturate(160%);
           border 1px var(--window-border);
           shadow inset 0 1px 0 rgba(255,255,255,.6), 0 40px 80px -24px rgba(0,0,0,.35)
Panel    : bg var(--panel); blur(30px); border-left 1px rgba(255,255,255,.12)
Card     : bg var(--card); radius 20; shadow 0 1px 2px rgba(16,24,40,.06), 0 8px 24px -12px rgba(16,24,40,.18)
Sidebar  : same recipe as Window, radius 36
Hover    : translateY(-2px), shadow grows to 0 16px 32px -12px
```

### Component inventory → region
| Component | Region in inspo 1 |
|---|---|
| `Backdrop` | blurred interior photo, full bleed |
| `BrowserBar` | floating pill top-centre: sidebar toggle, back/fwd, URL, reload, share/+/tabs |
| `Sidebar` | floating vertical pill, left: logo, 6 nav icons, theme switch at bottom |
| `GreetingHeader` | top-left of main column; search pill + bell top-right of main column |
| `KpiCard` ×4 | row 1: Calories (barcode), Heart Rate (ECG), Steps (ring), Sleep (barcode) |
| `ActivityChart` | row 2 left: spline, Jan–Oct, % axis, peak tooltip pill, Weekly dropdown |
| `WorkoutCard` | row 2 right: photo, title, 2 stat rows with coloured left border |
| `DietPlan` | row 3: section title + "View all", 3 cards, middle one solid orange |
| `ProfileHeader` | right column top: avatar, name and handle, more button |
| `BodyStats` | right column: Weight / Height / Age strip |
| `Calendar` | right column: month grid with status markers, prev/next |
| `ScheduledList` | right column bottom: 3 rows with thumbnail, tag, title, subtitle, dates |

---

### Revision (2026-11-30): from mock-up to app shell
The browser bar, interior backdrop and floating window above described the
inspo's presentation frame. The shipped dashboard drops them: the page sits
on `.dash-bg` (`--dash-base` plus faint orange, blue and green radial light),
the rail is sticky at `top: 1.5rem`, and the dark `Panel` is a standalone
`rounded-window` card, sticky on wide screens. Cards, tokens, type and
accents are unchanged.

## 3. Charts (from the dataviz method)
- **Activity**: a single series, so no legend box; the card title names it. 2 px orange
  spline with a soft area wash, recessive dashed grid, 1 axis (0–100%), one direct label
  (peak pill). Hover shows a crosshair and tooltip with the value in text ink, not orange.
- **KPI mini-viz**: decorative sparklines that sit next to a hero number. They carry
  `aria-hidden` because the number is the information.
- **Calendar status** (completed / today / missed) uses a status colour, plus a legend,
  plus an `aria-label` per day, so colour is never the only signal.

## 4. Breakpoints
| Name | Width | Behaviour |
|---|---|---|
| desktop | ≥ 1280 | full composition |
| tablet | 768–1279 | dashboard: right column moves below main; KPI 2×2; landing: headline shrinks, side copy stacks |
| mobile | < 768 | dashboard: single column, sidebar becomes bottom nav, browser bar hidden; landing: cards stack under the athlete |

## 5. Motion
- Landing: headline fades up (once), athlete parallax on scroll (0 → −80 px), hero cards
  stagger in at 0.08 s intervals, progress bar fills to 78%.
- Dashboard: KPI numbers count up, the chart line draws in, cards lift 2 px on hover.
- Everything is disabled under `prefers-reduced-motion`.

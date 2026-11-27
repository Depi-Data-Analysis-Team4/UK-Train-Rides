# Midnight Liquid Glass — Visual Identity & Design System

> **Project:** UK Train Rides Analytics — DEPI Graduation Project (Team 4)  
> **Design System Author:** Hessin Taha (Team Leader & End-to-End Visualization Lead)  
> **Primary Theme Asset:** [`04_Design_Assets_and_Deneb_Specs/Theme_and_Backgrounds/UK_Train_LiquidGlass_Theme.json`](../04_Design_Assets_and_Deneb_Specs/Theme_and_Backgrounds/UK_Train_LiquidGlass_Theme.json)

The **Midnight Liquid Glass** design system delivers a dark, high-contrast executive interface tailored for railway telemetry. Inspired by frosted translucent glass over deep slate night-sky tones, it minimizes visual fatigue while keeping operational alerts, punctuality metrics, and financial flows immediately scannable across `1920 × 1080` Power BI canvases and the standalone [`Interactive_Web_Preview.html`](../03_PowerBI_Dashboard/Interactive_Web_Preview.html).

---

## 1. Exact Color Palette

### Canvas, Surfaces & Typography
| Token Role | Hex Code | Preview | Usage |
|---|---|---|---|
| **Main Background** | `#0F172A` | ![#0F172A](https://img.shields.io/badge/-%230F172A-0F172A?style=flat-square) | Primary report & outspace background (`background`) |
| **Slate Layer (Light)** | `#1E293B` | ![#1E293B](https://img.shields.io/badge/-%231E293B-1E293B?style=flat-square) | Secondary surface containers & tooltip backdrops (`backgroundLight`) |
| **Slate Layer (Neutral)** | `#334155` | ![#334155](https://img.shields.io/badge/-%23334155-334155?style=flat-square) | Structural strokes, dividers & small-multiple gridlines (`backgroundNeutral`, `shapeStroke`) |
| **Deep Background** | `#020617` | ![#020617](https://img.shields.io/badge/-%23020617-020617?style=flat-square) | Deepest shadow canvas layer (`backgroundDark`) |
| **Main Text** | `#F8FAFC` | ![#F8FAFC](https://img.shields.io/badge/-%23F8FAFC-F8FAFC?style=flat-square) | Primary KPI values, visual titles & high-emphasis labels (`foreground`) |
| **Secondary Text** | `#CBD5E1` | ![#CBD5E1](https://img.shields.io/badge/-%23CBD5E1-CBD5E1?style=flat-square) | Subtitles, axis tick labels & descriptive captions (`foregroundNeutralSecondary`) |
| **Tertiary Text** | `#64748B` | ![#64748B](https://img.shields.io/badge/-%2364748B-64748B?style=flat-square) | Low-priority metadata & muted annotations (`foregroundNeutralTertiary`) |

### Data & Semantic Accent Palette
| Token Role | Hex Code | Preview | Usage |
|---|---|---|---|
| **Primary Cyan** | `#38BDF8` | ![#38BDF8](https://img.shields.io/badge/-%2338BDF8-38BDF8?style=flat-square) | Primary brand series, Standard Class, active tabs & table accents (`dataColors[0]`, `maximum`) |
| **Secondary Orange** | `#FB923C` | ![#FB923C](https://img.shields.io/badge/-%23FB923C-FB923C?style=flat-square) | Secondary comparison series, Weekend / Peak contrast & Station channel (`dataColors[1]`) |
| **Positive / On-Time** | `#34D399` | ![#34D399](https://img.shields.io/badge/-%2334D399-34D399?style=flat-square) | On-Time punctuality, Net Revenue & target-met states (`good`, `dataColors[2]`) |
| **Negative / Alert** | `#FB7185` | ![#FB7185](https://img.shields.io/badge/-%23FB7185-FB7185?style=flat-square) | Cancellations, Delay Repay refund deductions & critical thresholds (`bad`, `minimum`, `dataColors[3]`) |
| **Blue** | `#60A5FA` | ![#60A5FA](https://img.shields.io/badge/-%2360A5FA-60A5FA?style=flat-square) | Supporting volume series & First Class / intermediate waterfall bars (`dataColors[4]`) |
| **Warning** | `#FACC15` | ![#FACC15](https://img.shields.io/badge/-%23FACC15-FACC15?style=flat-square) | Moderate caution / neutral threshold states (`neutral`, `dataColors[5]`) |
| **Teal** | `#2DD4BF` | ![#2DD4BF](https://img.shields.io/badge/-%232DD4BF-2DD4BF?style=flat-square) | Complementary categorical series (`dataColors[6]`) |
| **Purple Midpoint** | `#A855F7` | ![#A855F7](https://img.shields.io/badge/-%23A855F7-A855F7?style=flat-square) | Gradient midpoint, Drill-Through accents & Avg Fare badge (`center`) |
| **Light Cyan** | `#7DD3FC` | ![#7DD3FC](https://img.shields.io/badge/-%237DD3FC-7DD3FC?style=flat-square) | Highlighted pill text, hover indicators & soft cyan callouts (`dataColors[7]`) |
| **Light Orange** | `#FDBA74` | ![#FDBA74](https://img.shields.io/badge/-%23FDBA74-FDBA74?style=flat-square) | Soft orange pill labels & revenue sub-annotations (`dataColors[8]`) |
| **Cool Gray** | `#94A3B8` | ![#94A3B8](https://img.shields.io/badge/-%2394A3B8-94A3B8?style=flat-square) | Slicer headers, label text & baseline categorical bars (`foregroundNeutralLight`, `dataColors[9]`) |

---

## 2. Glass Card & Canvas Specifications

Configured globally via `visualStyles["*"]["*"]` in `UK_Train_LiquidGlass_Theme.json`:

| Property | Exact Specification | Purpose |
|---|---|---|
| **Card Fill Color** | `#0D1322` | Deep midnight navy tint creating contrast over the blurred station wallpaper |
| **Background Transparency** | `68%` | Translucent frosted-glass effect allowing subtle ambient depth (`Dashboard_Wallpaper_Blur_1920x1080.jpg`) |
| **Border** | `#475569`, `1px` solid (`width: 1`) | Crisp slate glass rim defining each container |
| **Border Radius** | `20px` (`radius: 20`) | Smooth, modern Apple-inspired rounded corners |
| **Drop Shadow** | **Disabled** (`"show": false`) | Eliminates dark halo artifacts & improves Power BI rendering speed |
| **Default Padding** | `6px` (`left: 6`, `top: 6`, `right: 6`, `bottom: 6`) | Compact inner framing maximizing chart plot area on `1920 × 1080` canvases |
| **Wallpaper Optimization** | `87 KB` blurred twilight JPG (`1920 × 1080`) | Replaces heavy real-time SVG blur filters for near-instant Power BI page switching |

---

## 3. Typography & Chart Rules

| Element | Specification | Theme Configuration |
|---|---|---|
| **Font Family** | `Segoe UI` / `Segoe UI Semibold` | Native Power BI & Deneb readability at high density |
| **Visual Title** | `16pt`, `#F8FAFC` (`titleWrap: true`) | Clear primary visual hierarchy |
| **Visual Subtitle** | `12.5pt`, `#CBD5E1` | Concise analytical context directly beneath the title |
| **Axis Labels & Titles** | `10.5pt`, `#CBD5E1` (`foregroundNeutralSecondary`) | Clean legibility without competing with data marks |
| **Line Width** | `3` (`strokeWidth: 3`), smooth interpolation (`lineChartType: "smooth"`) | Bold, fluid trend lines across dark surfaces |
| **Markers** | Circle markers (`markerShape: "circle"`, `markerSize: 6`) | Crisp point readability on trend and scatter visuals |
| **Legend** | Bottom position, title hidden (`position: "Bottom"`, `showTitle: false`) | Maximizes horizontal plot space |
| **Gridlines** | Clean minimal gridlines (`gridlineShow: false` on line/area category axes) | Keeps focus on data marks and reference thresholds |

---

## 4. Subtle Micro-Interactions

Motion across the interactive web preview (`03_PowerBI_Dashboard/Interactive_Web_Preview.html`) and Power BI navigation controls is intentionally restrained to **`120ms–180ms`** smooth easing with **zero exaggerated bouncing or flashing animations**:

- **Page Navigation Tabs:** `transition: all 0.16s ease` for instant, fluid pill-tab switching across Executive, Routes, Delays, and Revenue views.
- **Filter Dropdown Triggers & Action Pills:** `transition: all 0.15s` for crisp hover border highlighting (`#38BDF8` rim) on slicers, `Station Deep-Dive >>>`, and `Reset Filters`.
- **Dropdown Chevron Rotation:** `transition: transform 0.18s` for subtle open/close feedback.
- **Dropdown Menu Option Hover:** `transition: background 0.12s` for immediate cursor tracking across filter items.

---

## 5. Complete 31 Deneb Visual Inventory

All **31 Deneb JSON specifications** (`22 Vega` + `9 Vega-Lite`) live under `04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/`:

### `01_KPIs/` — Executive KPI Cards (6 Specs)
| # | File | Engine | Visual Role |
|---:|---|---|---|
| 1 | `KPI_ALL_5_Combined.json` | Vega | High-speed unified 5-card KPI header strip (Total Tickets, On-Time Rate, Disruption, Net Revenue, Avg Fare) |
| 2 | `KPI_01_Total_Tickets.json` | Vega | Standalone Total Tickets KPI card (`31,653` tickets, `94.1% Done` pill) |
| 3 | `KPI_02_OnTime_Performance.json` | Vega | Standalone On-Time Rate KPI card (`92.3%`, `+9.0% vs 83.3%` pill) |
| 4 | `KPI_03_Network_Disruption.json` | Vega | Standalone Disruption KPI card (`13.2%`, `5.9% Cancel` pill) |
| 5 | `KPI_04_Net_Revenue.json` | Vega | Standalone Net Revenue KPI card (`£703,219`, `94.8% Net` pill) |
| 6 | `KPI_05_Avg_Ticket_Fare.json` | Vega | Standalone Average Ticket Fare KPI card (`£23.44`, `31,653 Tkt` pill) |

### `02_Page1_Executive/` — Executive Overview (6 Specs)
| # | File | Engine | Visual Role |
|---:|---|---|---|
| 7 | `P1-C01_railway_tracks.json` | Vega | Top Stations Ridership by Class — Standard vs First Class 3D bullet trains on dual tracks |
| 8 | `P1-C02_train_wheel_donut.json` | Vega | Ticket Type Volume Share — Advance, Off-Peak & Anytime locomotive wheel donut |
| 9 | `P1-C03_speedometer_gauge.json` | Vega | Network Punctuality Gauge — Gradient On-Time % vs `83.3%` National Rail target |
| 10 | `P1-C04_monthly_volume_trend.json` | Vega | Monthly Ridership & Revenue — Station-stop volume timeline with £ revenue pills |
| 11 | `P1-C05_journey_status_signal.json` | Vega-Lite | Journey Outcome Share — On Time, Delayed & Cancelled proportions |
| 12 | `P1-C06_hourly_commuter_wave.json` | Vega-Lite | 24-Hour Commuter Profile — Peak vs Off-Peak hourly departure volume |

### `03_Page2_Routes/` — Route Intelligence (6 Specs)
| # | File | Engine | Visual Role |
|---:|---|---|---|
| 13 | `P2-C01_station_corridor_flow.json` | Vega | Outbound vs Inbound Hub Flow — Departures vs Arrivals butterfly flow by hub |
| 14 | `P2-C02_station_signal_lollipop.json` | Vega | Departure Hub Volume & On-Time — Signal lollipop traffic ranking with punctuality % |
| 15 | `P2-C03_fare_vs_delay_scatter.json` | Vega-Lite | Top 6 Hubs: Fare vs Delay Matrix — Average fare vs delay minutes with `30m` alert threshold |
| 16 | `P2-C04_class_fare_dumbbell.json` | Vega | First vs Standard Fare Gap — Upgrade price premium (`+£`) dumbbell chart across hubs |
| 17 | `P2-C05_weekday_vs_weekend.json` | Vega-Lite | Weekday vs Weekend Rhythm — Commuter weekday vs leisure weekend demand by day |
| 18 | `P2-C06_station_scorecard_bars.json` | Vega | Station Hub Scorecard Board — Tickets, net revenue rails, and On-Time status pills |

### `04_Page3_Delays/` — Operational Delays (6 Specs)
| # | File | Engine | Visual Role |
|---:|---|---|---|
| 19 | `P3-C01_delay_clocks.json` | Vega | Station Delay Minute Dials — 60-minute stopwatch dials with Low/Moderate/Critical rings |
| 20 | `P3-C02_delay_reason_breakdown.json` | Vega-Lite | Disruption Root Causes — Delayed services ranked by operational cause |
| 21 | `P3-C03_delay_heatmap.json` | Vega | 24-Hour Delay Pulse Skyline — Hourly delay spikes vs `30m` critical threshold |
| 22 | `P3-C04_delay_distribution.json` | Vega-Lite | Delay Duration Brackets — Distribution from minor (`1–15m`) to severe (`>60m`) |
| 23 | `P3-C05_cancellation_rate_ranking.json` | Vega-Lite | Cancellation vs 2% Risk Limit — Stations ranked against `2%` operational alert line |
| 24 | `P3-C06_refund_impact_by_reason.json` | Vega-Lite | Delay Repay Refund Loss — Financial refund impact by delay category |

### `05_Page4_Revenue/` — Commercial Revenue (6 Specs)
| # | File | Engine | Visual Role |
|---:|---|---|---|
| 25 | `P4-C01_ticket_stubs.json` | Vega | National Rail Ticket Passes — Sales, volume share & avg fare ticket stubs (Advance, Off-Peak, Anytime) |
| 26 | `P4-C02_revenue_waterfall.json` | Vega | Gross-to-Net Revenue Waterfall — Standard + First Class = Gross Sales − Delay Refunds = Net Revenue |
| 27 | `P4-C03_purchase_channel_donut.json` | Vega | Online vs Station Bookings — Digital vs station revenue split donut |
| 28 | `P4-C04_payment_method_bars.json` | Vega-Lite | Payment Method Sales — Recorded sales by Credit Card, Contactless & Debit Card |
| 29 | `P4-C05_railcard_concession_bars.json` | Vega-Lite | Railcard Segment Revenue — Ticket sales across Railcard concession types |
| 30 | `P4-C06_revenue_pareto.json` | Vega | Station Revenue Pareto — Cumulative `80%` revenue concentration across top stations |

### `06_Tooltip/` — Custom Report Tooltip (1 Spec)
| # | File | Engine | Visual Role |
|---:|---|---|---|
| 31 | `Tooltip_Station_Performance.json` | Vega | Interactive dark glass hover tooltip displaying station punctuality, tickets, delays, and revenue |

<div align="center">

<img src="assets/screenshots/00_Cover_Screen_Team4_3D.jpg" alt="UK Train Rides Analytics — DEPI Team 4" width="100%" />

# UK Train Rides Analytics

### National Rail Executive Intelligence · Database `DepiTrainUKTeam4`

<a href="03_PowerBI_Dashboard/"><img src="assets/badges/badge_powerbi.svg" alt="Power BI" /></a>&nbsp;
<a href="02_SQL_Server_Database/"><img src="assets/badges/badge_sql.svg" alt="SQL Server" /></a>&nbsp;
<a href="04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/"><img src="assets/badges/badge_deneb.svg" alt="Deneb" /></a>&nbsp;
<a href="05_Documentation/"><img src="assets/badges/badge_dax.svg" alt="DAX" /></a>&nbsp;
<a href="05_Documentation/"><img src="assets/badges/badge_depi.svg" alt="DEPI" /></a>

<br/>

<a href="https://depi-data-analysis-team4.github.io/UK-Train-Rides/"><img src="assets/badges/launch_live_demo.svg" alt="Launch Live Interactive Dashboard" /></a>

[Overview](#overview) · [Team & Roles](#team-members--roles) · [Architecture](#end-to-end-architecture) · [KPIs](#executive-kpi-snapshot) · [Dashboard Gallery](#dashboard-gallery) · [Design System](#midnight-liquid-glass-design-system) · [Project Files](#project-files--repository-tree)

</div>

---

## Overview

An end-to-end Business Intelligence and Data Analytics solution analyzing **31,653 UK National Rail ticket transactions** (journey dates Jan–Apr 2024, advance purchases from Dec 2023) across **31 standardized British stations**.

The project spans the complete analytics lifecycle — from raw data cleaning and SQL Server relational warehousing through semantic DAX modeling to a fully custom **Midnight Liquid Glass** Power BI dashboard built with **31 bespoke Deneb visual specifications** (22 Vega + 9 Vega-Lite), interactive cross-page navigation, Station Deep-Dive Drill-Through, a custom hover tooltip, and a [Live Interactive Dashboard](https://depi-data-analysis-team4.github.io/UK-Train-Rides/).

---

## Team Members & Roles

<div align="center">

<img src="assets/badges/instructor_spotlight.svg" alt="Course Instructor: Eng. Mohamed Ahmed Saad — DEPI Data Analytics Track" />

</div>

<br/>

| Member | Role | Responsibilities |
|---|---|---|
| **Hessin Taha** | **Team Leader** · Visualization & Dashboard Engineering · SQL Co-Lead | Designed the Midnight Liquid Glass UI and Power BI theme, authored all 31 Deneb Vega/Vega-Lite specs, assembled the full report with interactive navigation, Drill-Through, Tooltip, live web dashboard, and co-led SQL Server engineering |
| **Salma Sameh** | Data Cleaning & Preparation | Raw data profiling, missing-value handling, station and delay-reason normalization, clean CSV preparation |
| **Ganna Amir** | DAX Modeling & Documentation | Authored and validated the 17 core DAX measures, semantic model KPIs, and project reference documentation |
| **Yassin Athula** | SQL Server & Star Schema Engineering | Collaborated with Hessin Taha to build `DepiTrainUKTeam4`, Star Schema tables, 11 Foreign Keys, and SQL validation scripts |
| **Ziad Emam** | Team Member | Analytical support, QA review, and presentation support |

---

## End-to-End Architecture

```mermaid
flowchart LR
    A["Raw Data\n31,653 Transactions"] --> B["Data Cleaning\n& Normalization\n(Salma Sameh)"]
    B --> C["SQL Server\nStar Schema & 11 FKs\n(Yassin Athula &\nHessin Taha)"]
    C --> D["Power BI\n17 DAX Measures\n(Ganna Amir)"]
    D --> E["Midnight Liquid Glass\n31 Deneb Visuals\n(Hessin Taha)"]

    style A fill:#1E293B,stroke:#38BDF8,color:#F8FAFC
    style B fill:#1E293B,stroke:#34D399,color:#F8FAFC
    style C fill:#1E293B,stroke:#FB923C,color:#F8FAFC
    style D fill:#1E293B,stroke:#A855F7,color:#F8FAFC
    style E fill:#1E293B,stroke:#38BDF8,color:#F8FAFC
```

**Star Schema:** 1 Fact Table (`Fact_Transactions`) + 6 Dimensions (`Dim_Date`, `Dim_Time`, `Dim_Station`, `Dim_Ticket`, `Dim_Purchase`, `Dim_JourneyStatus`) linked through **11 Role-Playing Foreign Keys** (2 Date, 4 Time, 2 Station, Ticket, Purchase, Status).

---

## Executive KPI Snapshot

All metrics reconciled across [`Fact_Transactions.csv`](01_Dataset_CSV/Fact_Transactions.csv), [`02_UK_Railway_Validation_and_KPIs.sql`](02_SQL_Server_Database/02_UK_Railway_Validation_and_KPIs.sql), and the live Power BI dashboard:

<table>
<tr>
<td align="center"><h3>31,653</h3><b>Total Tickets</b><br><sub>27,481 On-Time · 2,292 Delayed · 1,880 Cancelled</sub></td>
<td align="center"><h3>92.3% On-Time</h3><b>+9.0% vs 83.3% Target</b><br><sub>86.8% share of all journeys · 13.2% disruption</sub></td>
<td align="center"><h3>£703,219 Net Revenue</h3><b>94.8% Retention Rate</b><br><sub>£741,921 gross − £38,702 Delay Repay refunds</sub></td>
<td align="center"><h3>£23.44 Avg Fare</h3><b>Across 3 Ticket Types</b><br><sub>Advance £17.61 · Off-Peak £25.52 · Anytime £39.20</sub></td>
</tr>
</table>

| KPI | Value | Detail |
|---|---|---|
| **Total Tickets** | 31,653 | Jan–Apr 2024, ticket-transaction grain |
| **On-Time Rate** | 92.3% | +9.0% above the 83.3% National Rail target |
| **Disruption Rate** | 13.2% | 2,292 delayed + 1,880 cancelled |
| **Cancellation Rate** | 5.9% | Benchmarked at station level against a 2.0% alert limit |
| **Gross Sales** | £741,921 | £592,522 Standard + £149,399 First Class |
| **Refund Loss** | £38,702 | 5.2% of gross sales lost to Delay Repay |
| **Net Revenue** | £703,219 | 94.8% retained after refunds |
| **Average Fare** | £23.44 | Across Advance, Off-Peak, and Anytime passes |

---

## Dashboard Gallery

<table>
<tr>
<td width="50%">
<a href="assets/screenshots/01_Executive_Overview.png"><img src="assets/screenshots/01_Executive_Overview.png" alt="Executive Overview" width="100%"/></a>
<h4>Page 1 — Executive Overview</h4>
<ul>
<li>Top Stations Ridership by Class with 3D bullet trains, Ticket Type Wheel (55.5% Advance / 27.6% Off-Peak / 16.9% Anytime)</li>
<li>Network Punctuality Speedometer (92.3% vs 83.3% target), Monthly Volume with £ revenue pills, 24h Commuter Profile</li>
</ul>
</td>
<td width="50%">
<a href="assets/screenshots/02_Route_Intelligence.png"><img src="assets/screenshots/02_Route_Intelligence.png" alt="Route Intelligence" width="100%"/></a>
<h4>Page 2 — Route Intelligence</h4>
<ul>
<li>Outbound vs Inbound Hub Flow butterfly chart, Departure Hub Volume lollipop with On-Time ranking</li>
<li>Top 6 Fare vs Delay scatter (30m alert), First vs Standard Fare Gap dumbbell, Station Hub Scorecard</li>
</ul>
</td>
</tr>
<tr>
<td width="50%">
<a href="assets/screenshots/03_Operational_Delays.png"><img src="assets/screenshots/03_Operational_Delays.png" alt="Operational Delays" width="100%"/></a>
<h4>Page 3 — Operational Delays</h4>
<ul>
<li>60-min Station Delay Stopwatch Dials with Low / Moderate / Critical severity rings</li>
<li>Disruption Root Causes (Weather 927, Technical 472, Signal 451), Cancellation vs 2% Risk Limit</li>
</ul>
</td>
<td width="50%">
<a href="assets/screenshots/04_Commercial_Revenue.png"><img src="assets/screenshots/04_Commercial_Revenue.png" alt="Commercial Revenue" width="100%"/></a>
<h4>Page 4 — Commercial Revenue</h4>
<ul>
<li>Ticket Passes (Advance £309,274 · Off-Peak £223,338 · Anytime £209,309), Gross-to-Net Waterfall</li>
<li>Online 51.6% vs Station 48.4% split, Payment Methods (Credit Card £469,511), Revenue Pareto 80/20</li>
</ul>
</td>
</tr>
</table>

<div align="center">

#### Page 5 — Station Deep-Dive (Drill-Through)

<a href="assets/screenshots/05_Station_DeepDive_DrillThrough.png"><img src="assets/screenshots/05_Station_DeepDive_DrillThrough.png" alt="Station Deep-Dive Drill-Through" width="85%"/></a>

*Interactive drill-through with Station Class Ridership Track, Station Delay Stopwatch Dial, Station Ticket Mix Passes, and Station Gross-to-Net Bridge.*

</div>

---

## Midnight Liquid Glass Design System

Full reference: [`Visual_Identity_and_Design_System.md`](05_Documentation/Visual_Identity_and_Design_System.md)

### Color Palette

| Swatch | Token | Hex | Usage |
|---|---|---|---|
| <img src="assets/badges/swatch_0F172A.svg" width="14" height="14" /> | Main Background | `#0F172A` | Primary report canvas |
| <img src="assets/badges/swatch_0D1322.svg" width="14" height="14" /> | Glass Card Fill | `#0D1322` | Card background at 68% transparency |
| <img src="assets/badges/swatch_1E293B.svg" width="14" height="14" /> | Slate Layer | `#1E293B` | Secondary surface containers |
| <img src="assets/badges/swatch_38BDF8.svg" width="14" height="14" /> | Primary Cyan | `#38BDF8` | Brand series, active tabs, table accents |
| <img src="assets/badges/swatch_FB923C.svg" width="14" height="14" /> | Secondary Orange | `#FB923C` | Comparison series, Weekend / Peak contrast |
| <img src="assets/badges/swatch_34D399.svg" width="14" height="14" /> | Positive | `#34D399` | On-Time, Net Revenue, target-met states |
| <img src="assets/badges/swatch_FB7185.svg" width="14" height="14" /> | Negative | `#FB7185` | Cancellations, refund deductions, alerts |
| <img src="assets/badges/swatch_A855F7.svg" width="14" height="14" /> | Purple Midpoint | `#A855F7` | Gradient midpoint, Drill-Through accents |
| <img src="assets/badges/swatch_60A5FA.svg" width="14" height="14" /> | Blue | `#60A5FA` | Supporting volume series, First Class |
| <img src="assets/badges/swatch_FACC15.svg" width="14" height="14" /> | Warning | `#FACC15` | Moderate caution / neutral states |

### Glass Card & Motion Specs

| Property | Value |
|---|---|
| **Card Fill** | `#0D1322` at 68% transparency over blurred twilight wallpaper (87 KB) |
| **Border** | 1px `#475569` solid, 20px border radius |
| **Drop Shadow** | Disabled (zero dark halo artifacts) |
| **Padding** | 6px all sides |
| **Typography** | 16pt titles, 12.5pt subtitles, 10.5pt axis labels (Segoe UI) |
| **Charts** | Stroke width 3, circle markers (size 6), bottom legend (title hidden) |
| **Micro-Interactions** | 120–180ms transitions (`all 0.16s ease`, `transform 0.18s`, `background 0.12s`) |

<details>
<summary><strong>All 31 Deneb Visual Specifications (22 Vega + 9 Vega-Lite)</strong></summary>

| Group | Visuals |
|---|---|
| **01_KPIs** (6 Vega) | `KPI_ALL_5_Combined` · `KPI_01_Total_Tickets` · `KPI_02_OnTime_Performance` · `KPI_03_Network_Disruption` · `KPI_04_Net_Revenue` · `KPI_05_Avg_Ticket_Fare` |
| **02_Executive** (4 Vega, 2 VL) | `P1-C01_railway_tracks` · `P1-C02_train_wheel_donut` · `P1-C03_speedometer_gauge` · `P1-C04_monthly_volume_trend` · `P1-C05_journey_status_signal` · `P1-C06_hourly_commuter_wave` |
| **03_Routes** (4 Vega, 2 VL) | `P2-C01_station_corridor_flow` · `P2-C02_station_signal_lollipop` · `P2-C03_fare_vs_delay_scatter` · `P2-C04_class_fare_dumbbell` · `P2-C05_weekday_vs_weekend` · `P2-C06_station_scorecard_bars` |
| **04_Delays** (2 Vega, 4 VL) | `P3-C01_delay_clocks` · `P3-C02_delay_reason_breakdown` · `P3-C03_delay_heatmap` · `P3-C04_delay_distribution` · `P3-C05_cancellation_rate_ranking` · `P3-C06_refund_impact_by_reason` |
| **05_Revenue** (4 Vega, 2 VL) | `P4-C01_ticket_stubs` · `P4-C02_revenue_waterfall` · `P4-C03_purchase_channel_donut` · `P4-C04_payment_method_bars` · `P4-C05_railcard_concession_bars` · `P4-C06_revenue_pareto` |
| **06_Tooltip** (1 Vega) | `Tooltip_Station_Performance` |

All JSON specs are in [`04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/).

</details>

---

## Work Plan

| Phase | Stage | Deliverables |
|---|---|---|
| 1 | **Data Cleaning & Normalization** | Profiled raw transactions, standardized 31 station names and 17 journey status categories, exported 7 Star Schema CSVs |
| 2 | **SQL Server Star Schema** | Built `DepiTrainUKTeam4` with 11 Role-Playing Foreign Keys, zero orphan rows, and `.bak` backup |
| 3 | **Power BI Semantic Model** | Baseline `.pbix` with active/inactive relationships and 17 validated DAX measures |
| 4 | **Midnight Liquid Glass UI** | Applied theme JSON, blurred wallpaper, 3D cover, 31 Deneb visuals, Drill-Through, and Tooltip |
| 5 | **Validation & Delivery** | Reconciled every KPI against SQL, finalized documentation, shipped HTML web preview |

---

## Project Files & Repository Tree

```text
UK-Train-Rides/
├── 01_Dataset_CSV/                         # 7 Star Schema CSVs (1 Fact + 6 Dimensions)
│   ├── Fact_Transactions.csv               # 31,653 ticket transactions with 11 FKs
│   ├── Dim_Date.csv                        # 183 calendar dates
│   ├── Dim_Time.csv                        # 86,401 second-level time rows
│   ├── Dim_Station.csv                     # 31 standardized UK stations
│   ├── Dim_Ticket.csv                      # 24 ticket type/class/railcard combinations
│   ├── Dim_Purchase.csv                    # 6 channel/payment method pairs
│   ├── Dim_JourneyStatus.csv               # 17 status/delay reason categories
│   └── README.md
├── 02_SQL_Server_Database/                 # SQL Server warehouse
│   ├── DepiTrainUKTeam4.bak               # Full database backup (7 tables, 11 FKs)
│   ├── 01_UK_Railway_Schema_Build_Script.sql
│   ├── 02_UK_Railway_Validation_and_KPIs.sql
│   └── README.md
├── 03_PowerBI_Dashboard/                   # BI reporting layer
│   ├── UK_Railway_Analytics_Team4_Dashboard.pbix
│   ├── UK_Railway_DataModel_Base.pbix
│   ├── Interactive_Web_Preview.html
│   └── README.md
├── 04_Design_Assets_and_Deneb_Specs/       # Visual system
│   ├── Theme_and_Backgrounds/
│   ├── Deneb_JSON_Visuals/                 # 31 Vega & Vega-Lite specs
│   └── README.md
├── 05_Documentation/                       # Technical references
│   ├── UK_Railway_Data_Model_Reference.docx
│   ├── UK_Railway_DAX_Measures_Reference.docx
│   ├── UK_Railway_LiquidGlass_Setup_Guide.docx
│   ├── Visual_Identity_and_Design_System.md
│   └── README.md
├── assets/
│   ├── badges/                             # Local SVG badges, buttons & color swatches
│   └── screenshots/                        # Dashboard screenshots
├── index.html                              # GitHub Pages live interactive dashboard
└── README.md
```

| Folder | Quick Link |
|---|---|
| Data & Warehouse | [`01_Dataset_CSV/`](01_Dataset_CSV/) · [`02_SQL_Server_Database/`](02_SQL_Server_Database/) |
| BI Report & Live Demo | [`03_PowerBI_Dashboard/`](03_PowerBI_Dashboard/) · [Live Interactive Dashboard (GitHub Pages)](https://depi-data-analysis-team4.github.io/UK-Train-Rides/) |
| Visual System & Specs | [`04_Design_Assets_and_Deneb_Specs/`](04_Design_Assets_and_Deneb_Specs/) · [`Visual_Identity_and_Design_System.md`](05_Documentation/Visual_Identity_and_Design_System.md) |
| Technical Guides | [`Data_Model_Reference.docx`](05_Documentation/UK_Railway_Data_Model_Reference.docx) · [`DAX_Measures_Reference.docx`](05_Documentation/UK_Railway_DAX_Measures_Reference.docx) · [`LiquidGlass_Setup_Guide.docx`](05_Documentation/UK_Railway_LiquidGlass_Setup_Guide.docx) |

<div align="center">

<img src="assets/screenshots/00_Cover_Screen_Team4_3D.jpg" alt="UK Train Rides Analytics — DEPI Team 4 3D Cover Screen" width="100%" />

# UK Train Rides Analytics — National Rail Executive Intelligence

**End-to-End DEPI Graduation Project (Team 4) · Database: `DepiTrainUKTeam4`**

[![SQL Server](https://img.shields.io/badge/SQL_Server-DepiTrainUKTeam4-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)](02_SQL_Server_Database/)
[![Power BI](https://img.shields.io/badge/Power_BI-Star_Schema_&_DAX-F2C811?style=for-the-badge&logo=powerbi&logoColor=black)](03_PowerBI_Dashboard/)
[![Deneb](https://img.shields.io/badge/Deneb-Vega_%2F_Vega--Lite-38BDF8?style=for-the-badge&logo=vega&logoColor=black)](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/)
[![DAX](https://img.shields.io/badge/DAX-17_Core_Measures-34D399?style=for-the-badge)](05_Documentation/)
[![DEPI](https://img.shields.io/badge/DEPI-Data_Analytics_Track-A855F7?style=for-the-badge)](05_Documentation/)

[![Journeys](https://img.shields.io/badge/Total_Journeys-31%2C653-38BDF8?style=flat-square)](#key-performance-indicators-kpis)
[![On-Time Rate](https://img.shields.io/badge/On--Time_Rate-92.3%25_(%2B9.0%25_vs_Target)-34D399?style=flat-square)](#key-performance-indicators-kpis)
[![Net Revenue](https://img.shields.io/badge/Net_Revenue-%C2%A3703%2C219-FB923C?style=flat-square)](#key-performance-indicators-kpis)
[![Deneb Specs](https://img.shields.io/badge/Deneb_Specs-31_Custom_Visuals-A855F7?style=flat-square)](#midnight-liquid-glass-design-system--visual-inventory)
[![Foreign Keys](https://img.shields.io/badge/Star_Schema-11_Role--Playing_FKs-60A5FA?style=flat-square)](02_SQL_Server_Database/01_UK_Railway_Schema_Build_Script.sql)

</div>

---

## 1. Project Name
**UK Train Rides Analytics — National Rail Executive Intelligence (`DepiTrainUKTeam4`)**

## 2. Project Idea
An end-to-end Business Intelligence and Data Analytics solution analyzing **31,653 UK National Rail ticket transactions** (journey dates **Jan–Apr 2024**, ticket-transaction grain; advance purchases starting Dec 2023) across **31 standardized British stations**.

The architecture spans the complete analytics lifecycle:
- **Cleaned Star Schema Dataset (`01_Dataset_CSV/`):** Normalized `Fact_Transactions` (31,653 rows) paired with 6 dimensions (`Dim_Date`, `Dim_Time`, `Dim_Station`, `Dim_Ticket`, `Dim_Purchase`, `Dim_JourneyStatus`).
- **Relational Warehouse (`02_SQL_Server_Database/`):** Production SQL Server database `DepiTrainUKTeam4` enforcing **11 Role-Playing Foreign Keys** (2 Date roles, 4 Time roles, 2 Station roles, plus Ticket, Purchase, and Journey Status) and verified KPI validation queries.
- **Semantic Model & UI (`03_PowerBI_Dashboard/` & `04_Design_Assets_and_Deneb_Specs/`):** **17 core DAX measures** driving a custom **Midnight Liquid Glass** Power BI report built with **31 bespoke Deneb (22 Vega + 9 Vega-Lite) visual specifications**, interactive cross-page navigation, Station Deep-Dive Drill-Through, custom hover tooltip, and a standalone [`Interactive_Web_Preview.html`](03_PowerBI_Dashboard/Interactive_Web_Preview.html).

---

## 3. Team Members & Exact Roles & Responsibilities

| Team Member | Role | Exact Responsibilities |
|---|---|---|
| **Hessin Taha** | **Team Leader \| End-to-End Visualization & Dashboard Engineering & SQL Server Co-Lead** | Designed the **Midnight Liquid Glass** UI & Power BI theme (`UK_Train_LiquidGlass_Theme.json`), authored & coded all **31 Deneb Vega/Vega-Lite JSON specs**, assembled the full Power BI report, built interactive navigation, Station Deep-Dive Drill-Through, custom Station Tooltip, HTML web preview, and co-led SQL Server Star Schema engineering. |
| **Salma Sameh** | **Data Cleaning & Preparation** | Performed raw dataset profiling, missing-value handling, station & delay-reason standardization/normalization, and produced the clean Star Schema CSV deliverables. |
| **Ganna Amir** | **DAX Modeling & Project Documentation** | Authored and validated the **17 core DAX measures**, semantic model KPI logic, and project reference documentation (`UK_Railway_Data_Model_Reference.docx`, `UK_Railway_DAX_Measures_Reference.docx`). |
| **Yassin Athula** | **SQL Server & Star Schema Engineering** | Collaborated with **Hessin Taha** to engineer `DepiTrainUKTeam4`, construct the Star Schema tables, enforce all **11 Role-Playing Foreign Keys**, and execute SQL integrity & KPI validation scripts. |
| **Ziad Emam** | **Team Member** | Provided analytical support, dashboard QA review, and graduation presentation support. |

## 4. Course Instructor
**Eng. Mohamed Ahmed Saad** — DEPI Data Analytics Track

---

## 5. Work Plan (5-Phase Delivery Pipeline)

| Phase | Stage | Key Deliverables & Verification |
|---|---|---|
| **Phase 1** | **Data Cleaning & Normalization** | Profiled raw railway transactions, standardized 31 UK station names and 17 journey status/delay categories, mapped second-level time keys (`86,401` rows incl. `-1` N/A), and exported 7 Star Schema CSVs. |
| **Phase 2** | **SQL Server Star Schema & 11 FKs** | Built `DepiTrainUKTeam4` via [`01_UK_Railway_Schema_Build_Script.sql`](02_SQL_Server_Database/01_UK_Railway_Schema_Build_Script.sql), linked **11 Role-Playing Foreign Keys** with zero orphan rows, and captured [`DepiTrainUKTeam4.bak`](02_SQL_Server_Database/DepiTrainUKTeam4.bak). |
| **Phase 3** | **Power BI Semantic Model & 17 DAX Measures** | Constructed the baseline semantic model ([`UK_Railway_DataModel_Base.pbix`](03_PowerBI_Dashboard/UK_Railway_DataModel_Base.pbix)) with active/inactive role-playing relationships and 17 validated DAX measures. |
| **Phase 4** | **Midnight Liquid Glass UI & 31 Deneb Visuals** | Applied [`UK_Train_LiquidGlass_Theme.json`](04_Design_Assets_and_Deneb_Specs/Theme_and_Backgrounds/UK_Train_LiquidGlass_Theme.json), `87 KB` blurred twilight wallpaper, 3D Team 4 cover screen, 31 Vega/Vega-Lite JSON visuals, Drill-Through, and Tooltip into [`UK_Railway_Analytics_Team4_Dashboard.pbix`](03_PowerBI_Dashboard/UK_Railway_Analytics_Team4_Dashboard.pbix). |
| **Phase 5** | **Cross-Validation, Documentation & Final Delivery** | Reconciled every Power BI KPI against [`02_UK_Railway_Validation_and_KPIs.sql`](02_SQL_Server_Database/02_UK_Railway_Validation_and_KPIs.sql), finalized the `.docx` guides + [`Visual_Identity_and_Design_System.md`](05_Documentation/Visual_Identity_and_Design_System.md), and shipped [`Interactive_Web_Preview.html`](03_PowerBI_Dashboard/Interactive_Web_Preview.html). |

---

## 6. Key Performance Indicators (KPIs)

All headline metrics below are reconciled directly across [`Fact_Transactions.csv`](01_Dataset_CSV/Fact_Transactions.csv), [`02_UK_Railway_Validation_and_KPIs.sql`](02_SQL_Server_Database/02_UK_Railway_Validation_and_KPIs.sql), and the live Power BI dashboard:

| KPI | Verified Value | Analytical Context |
|---|---|---|
| **Total Tickets** | **31,653** | Complete Jan–Apr 2024 UK National Rail ticket transactions (`27,481` On-Time, `2,292` Delayed, `1,880` Cancelled; `94.1%` non-cancelled completion) |
| **On-Time Rate** | **92.3%** | `+9.0%` above the `83.3%` National Rail benchmark (`27,481` on-schedule out of `29,773` operated non-cancelled services; `86.8%` share of all tickets) |
| **Disruption Rate** | **13.2%** | Combined delayed (`2,292`) and cancelled (`1,880`) ticket share across the `31,653` total journeys |
| **Cancellation Rate** | **5.9%** | `1,880` cancelled services (`5.94%`), benchmarked at station level against a `2.0%` operational alert limit |
| **Gross Sales** | **£741,921** | `£592,522` Standard Class + `£149,399` First Class (`Online 51.6% / £382,754` vs `Station 48.4% / £359,167`) |
| **Refund Loss (Delay Repay)** | **£38,702** | Total fare value refunded due to operational disruptions (`5.2%` of gross ticket sales) |
| **Net Revenue** | **£703,219** | `94.8%` net revenue retention after Delay Repay refunds (`£741,921 − £38,702`) |
| **Average Ticket Fare** | **£23.44** | Mean ticket price across Advance (`£17.61`), Off-Peak (`£25.52`), and Anytime (`£39.20`) passes |

---

## 7. Midnight Liquid Glass Design System & Visual Inventory

Our custom **Midnight Liquid Glass** visual language unifies the Power BI theme, 31 Deneb charts, and HTML preview under one cohesive spec (full reference in [`05_Documentation/Visual_Identity_and_Design_System.md`](05_Documentation/Visual_Identity_and_Design_System.md)):

- **Core Color Swatches:**  
  ![Main BG #0F172A](https://img.shields.io/badge/Main_BG-%230F172A-0F172A?style=flat-square)
  ![Glass Fill #0D1322](https://img.shields.io/badge/Glass_Fill-%230D1322-0D1322?style=flat-square)
  ![Cyan #38BDF8](https://img.shields.io/badge/Primary_Cyan-%2338BDF8-38BDF8?style=flat-square)
  ![Orange #FB923C](https://img.shields.io/badge/Secondary_Orange-%23FB923C-FB923C?style=flat-square)
  ![Positive #34D399](https://img.shields.io/badge/Positive-%2334D399-34D399?style=flat-square)
  ![Alert #FB7185](https://img.shields.io/badge/Negative-%23FB7185-FB7185?style=flat-square)
  ![Purple #A855F7](https://img.shields.io/badge/Midpoint-%23A855F7-A855F7?style=flat-square)
- **Glass Card Styling:** `#0D1322` background fill at `68%` transparency, `1px` `#475569` border, `20px` border radius, zero drop shadow (`dropShadow: false`), `6px` padding, paired with an `87 KB` blurred station wallpaper for fast Power BI switching.
- **Typography & Chart Precision:** `16pt` titles (`#F8FAFC`), `12.5pt` subtitles (`#CBD5E1`), `10.5pt` axis labels, smooth lines (`strokeWidth: 3`), circle markers (`size: 6`), bottom legends with hidden titles, and clean minimal gridlines.
- **Subtle Micro-Interactions:** Fast `120ms–180ms` transitions (`all 0.16s ease`, `transform 0.18s`, `background 0.12s`) in the interactive UI with zero exaggerated bouncing or flashing animations.

<details>
<summary><strong>Explore Complete Inventory of All 31 Deneb Specs (22 Vega + 9 Vega-Lite)</strong></summary>

| Group | Visual Specifications |
|---|---|
| **`01_KPIs/` (6 Vega)** | [`KPI_ALL_5_Combined.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/01_KPIs/KPI_ALL_5_Combined.json), [`KPI_01_Total_Tickets.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/01_KPIs/KPI_01_Total_Tickets.json), [`KPI_02_OnTime_Performance.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/01_KPIs/KPI_02_OnTime_Performance.json), [`KPI_03_Network_Disruption.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/01_KPIs/KPI_03_Network_Disruption.json), [`KPI_04_Net_Revenue.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/01_KPIs/KPI_04_Net_Revenue.json), [`KPI_05_Avg_Ticket_Fare.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/01_KPIs/KPI_05_Avg_Ticket_Fare.json) |
| **`02_Page1_Executive/` (4 Vega, 2 Vega-Lite)** | [`P1-C01_railway_tracks.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/02_Page1_Executive/P1-C01_railway_tracks.json), [`P1-C02_train_wheel_donut.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/02_Page1_Executive/P1-C02_train_wheel_donut.json), [`P1-C03_speedometer_gauge.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/02_Page1_Executive/P1-C03_speedometer_gauge.json), [`P1-C04_monthly_volume_trend.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/02_Page1_Executive/P1-C04_monthly_volume_trend.json), [`P1-C05_journey_status_signal.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/02_Page1_Executive/P1-C05_journey_status_signal.json), [`P1-C06_hourly_commuter_wave.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/02_Page1_Executive/P1-C06_hourly_commuter_wave.json) |
| **`03_Page2_Routes/` (4 Vega, 2 Vega-Lite)** | [`P2-C01_station_corridor_flow.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/03_Page2_Routes/P2-C01_station_corridor_flow.json), [`P2-C02_station_signal_lollipop.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/03_Page2_Routes/P2-C02_station_signal_lollipop.json), [`P2-C03_fare_vs_delay_scatter.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/03_Page2_Routes/P2-C03_fare_vs_delay_scatter.json), [`P2-C04_class_fare_dumbbell.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/03_Page2_Routes/P2-C04_class_fare_dumbbell.json), [`P2-C05_weekday_vs_weekend.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/03_Page2_Routes/P2-C05_weekday_vs_weekend.json), [`P2-C06_station_scorecard_bars.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/03_Page2_Routes/P2-C06_station_scorecard_bars.json) |
| **`04_Page3_Delays/` (2 Vega, 4 Vega-Lite)** | [`P3-C01_delay_clocks.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/04_Page3_Delays/P3-C01_delay_clocks.json), [`P3-C02_delay_reason_breakdown.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/04_Page3_Delays/P3-C02_delay_reason_breakdown.json), [`P3-C03_delay_heatmap.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/04_Page3_Delays/P3-C03_delay_heatmap.json), [`P3-C04_delay_distribution.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/04_Page3_Delays/P3-C04_delay_distribution.json), [`P3-C05_cancellation_rate_ranking.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/04_Page3_Delays/P3-C05_cancellation_rate_ranking.json), [`P3-C06_refund_impact_by_reason.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/04_Page3_Delays/P3-C06_refund_impact_by_reason.json) |
| **`05_Page4_Revenue/` (4 Vega, 2 Vega-Lite)** | [`P4-C01_ticket_stubs.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/05_Page4_Revenue/P4-C01_ticket_stubs.json), [`P4-C02_revenue_waterfall.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/05_Page4_Revenue/P4-C02_revenue_waterfall.json), [`P4-C03_purchase_channel_donut.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/05_Page4_Revenue/P4-C03_purchase_channel_donut.json), [`P4-C04_payment_method_bars.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/05_Page4_Revenue/P4-C04_payment_method_bars.json), [`P4-C05_railcard_concession_bars.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/05_Page4_Revenue/P4-C05_railcard_concession_bars.json), [`P4-C06_revenue_pareto.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/05_Page4_Revenue/P4-C06_revenue_pareto.json) |
| **`06_Tooltip/` (1 Vega)** | [`Tooltip_Station_Performance.json`](04_Design_Assets_and_Deneb_Specs/Deneb_JSON_Visuals/06_Tooltip/Tooltip_Station_Performance.json) |

</details>

---

## 8. Live Power BI Dashboard Showcase

### Page 1 — Executive Overview
> *Top Stations Ridership by Class (3D bullet trains), Ticket Type Wheel (`55.5%` Advance / `27.6%` Off-Peak / `16.9%` Anytime), Network Punctuality Speedometer (`92.3%` vs `83.3%` target), Monthly Volume & Revenue Pills, Journey Outcome Share, and 24-Hour Commuter Profile.*

![Executive Overview](assets/screenshots/01_Executive_Overview.png)

### Page 2 — Route Intelligence
> *Outbound vs Inbound Hub Flow, Departure Hub Volume & On-Time Lollipop, Top 6 Hubs Fare vs Delay Matrix (`30m` alert threshold), First vs Standard Class Fare Gap Dumbbell, Weekday vs Weekend Rhythm, and Station Hub Scorecard Board.*

![Route Intelligence](assets/screenshots/02_Route_Intelligence.png)

### Page 3 — Operational Delays
> *60-Minute Station Delay Stopwatch Dials, Disruption Root Causes (Weather `927`, Technical Issue `472`, Signal Failure `451`), 24-Hour Delay Pulse Skyline, Delay Duration Brackets (`1–15m` to `>60m`), Cancellation vs `2.0%` Risk Limit, and Delay Repay Refund Loss by Category.*

![Operational Delays](assets/screenshots/03_Operational_Delays.png)

### Page 4 — Commercial Revenue
> *National Rail Ticket Passes (`Advance £309,274`, `Off-Peak £223,338`, `Anytime £209,309`), Gross-to-Net Waterfall (`£592,522 + £149,399 = £741,921 − £38,702 = £703,219`), Online (`51.6%`) vs Station (`48.4%`) Bookings, Payment Methods (`Credit Card £469,511`), Railcard Segments, and Station Revenue Pareto.*

![Commercial Revenue](assets/screenshots/04_Commercial_Revenue.png)

### Page 5 — Station Deep-Dive (Drill-Through)
> *Interactive station drill-through page with `<<< Back to Dashboard` navigation, combining Station Class Ridership Track, Station Delay Stopwatch Dial, Station Ticket Mix Passes, and Station Gross-to-Net Bridge.*

![Station Deep-Dive Drill-Through](assets/screenshots/05_Station_DeepDive_DrillThrough.png)

---

## 9. Project Files & Repository Tree

```text
UK-Train-Rides/
├── 01_Dataset_CSV/
│   ├── Fact_Transactions.csv               # 31,653 railway ticket transactions (11 Foreign Keys)
│   ├── Dim_Date.csv                        # 183 calendar dates
│   ├── Dim_Time.csv                        # 86,401 second-level time rows (incl. -1 N/A & Peak flags)
│   ├── Dim_Station.csv                     # 31 standardized UK railway stations
│   ├── Dim_Ticket.csv                      # 24 ticket type, class & railcard combinations
│   ├── Dim_Purchase.csv                    # 6 purchase channel & payment method pairs
│   ├── Dim_JourneyStatus.csv               # 17 journey status & standardized delay reasons
│   └── README.md
├── 02_SQL_Server_Database/
│   ├── DepiTrainUKTeam4.bak                # Full SQL Server database backup (7 tables, 11 FKs)
│   ├── 01_UK_Railway_Schema_Build_Script.sql
│   ├── 02_UK_Railway_Validation_and_KPIs.sql
│   └── README.md
├── 03_PowerBI_Dashboard/
│   ├── UK_Railway_Analytics_Team4_Dashboard.pbix  # Final Midnight Liquid Glass Power BI report
│   ├── UK_Railway_DataModel_Base.pbix             # Baseline Star Schema + 17 DAX measures
│   ├── Interactive_Web_Preview.html               # Standalone interactive browser preview
│   └── README.md
├── 04_Design_Assets_and_Deneb_Specs/
│   ├── Theme_and_Backgrounds/
│   │   ├── UK_Train_LiquidGlass_Theme.json
│   │   ├── Cover_Screen_Team4_3D_1920x1080.jpg
│   │   └── Dashboard_Wallpaper_Blur_1920x1080.jpg
│   ├── Deneb_JSON_Visuals/                 # 31 Vega & Vega-Lite JSON specifications (01_KPIs..06_Tooltip)
│   └── README.md
├── 05_Documentation/
│   ├── UK_Railway_Data_Model_Reference.docx
│   ├── UK_Railway_DAX_Measures_Reference.docx
│   ├── UK_Railway_LiquidGlass_Setup_Guide.docx
│   ├── Visual_Identity_and_Design_System.md
│   └── README.md
├── assets/
│   └── screenshots/                        # High-resolution 00_Cover_Screen through 05_Station_DeepDive
└── README.md
```

### Quick Navigation Links
- **Data & Warehouse:** [`01_Dataset_CSV/`](01_Dataset_CSV/) · [`02_SQL_Server_Database/`](02_SQL_Server_Database/)
- **BI Report & Preview:** [`03_PowerBI_Dashboard/`](03_PowerBI_Dashboard/) · [`Interactive_Web_Preview.html`](03_PowerBI_Dashboard/Interactive_Web_Preview.html)
- **Visual System & Specs:** [`04_Design_Assets_and_Deneb_Specs/`](04_Design_Assets_and_Deneb_Specs/) · [`Visual_Identity_and_Design_System.md`](05_Documentation/Visual_Identity_and_Design_System.md)
- **Technical Guides:** [`UK_Railway_Data_Model_Reference.docx`](05_Documentation/UK_Railway_Data_Model_Reference.docx) · [`UK_Railway_DAX_Measures_Reference.docx`](05_Documentation/UK_Railway_DAX_Measures_Reference.docx) · [`UK_Railway_LiquidGlass_Setup_Guide.docx`](05_Documentation/UK_Railway_LiquidGlass_Setup_Guide.docx)

# 🚄 UK Train Rides Analytics — RailPulse UK (`v5.1`)

> **DEPI Data Analytics Track — Graduation Project (Team 4)**  
> **Instructor:** Eng. Mohamed Ahmed Saad · **Database:** `DepiTrainUKTeam4` (SQL Server Star Schema) · **Live Web App:** [Launch RailPulse UK Interactive Dashboard](https://depi-data-analysis-team4.github.io/UK-Train-Rides/)

![Landing Cover](assets/screenshots/00_landing_cover.jpg)

---

## 🎯 Executive Summary

**RailPulse UK** transforms **31,653 UK National Rail ticket transactions** (January–April) across **31 stations** and **64 origin–destination corridors** into an end-to-end decision-support suite combining **SQL Server Star Schema engineering**, **17 governed DAX measures**, a **6-page Midnight Liquid Glass Power BI report (`49/49` Vector SVG visuals)**, and a **1:1 interactive responsive Web App** hosted on GitHub Pages.

| Core Metric | Verified Value | Executive Context |
| :--- | :---: | :--- |
| **Total Tickets Analyzed** | **31,653** | 29,773 completed (`94.1%`) across 31 hubs & 64 corridors |
| **Network On-Time Rate** | **92.3%** | **+9.0 pts** above the 83.3% National Rail benchmark |
| **Disruption Rate** | **13.2%** | 2,292 Delayed (`7.2%`) + 1,880 Cancelled (`5.9%`) |
| **Net Revenue Retained** | **£703,219** | Gross `£741,921` minus `£38,702` Delay Repay (`94.8%` retention) |
| **Controllable Refund Loss** | **69.0%** | `£26,713` driven by internal Mechanical/Technical + HR/Staffing |
| **Station × Debit Card Leak** | **74.2%** | `£24,146` refunded (`485` claims) vs `<3%` across all other payment combos |

---

## 🔥 Top Forensic & Business Discoveries

1. **74.2% Station × Debit Card Refund Leakage (`£24,146`)**: Every other channel × payment combination stays between `1.7%` and `2.9%`, while **Station × Debit Card** alone accounts for **62% of total company refund payouts**.
2. **Short-Delay Refund Paradox (`92%` of Delay Refunds)**: Delays of **1–30 minutes** drive **92% of delay refund payouts (`£24,074`, `46%` claim rate)** because their average ticket price is **`£49–£64`**, whereas **`>60m` delays** (`323` trips, `0%` claims) have an average fare of only **`£4–£10`**.
3. **5.3× Long-Haul Delay Escalation**: Medium journeys (`45–90m`) run at `3.3%` delay (`£16.38` avg fare), whereas Long journeys (`90–150m`) jump to **`£64.88`** and **`17.4%` delay** (`22.2%` on Express `>150m`).
4. **Critical Risk Corridor (`Liverpool Lime Street → London Euston`)**: **`80.1%` disruption rate** on `1,097` tickets averaging **`£103.3`** (`£113K` gross sales exposed).
5. **69.0% Controllable Internal Refund Loss**: While Weather tops incident count (`927`), **Mechanical/Technical (`£15,046`) + HR/Staffing (`£11,667`)** drive **`69.0%`** of actual financial payouts.

---

## 🖥️ 6-Page Dashboard Showcase (`v5.1` · 49 Vector SVG Visuals + Custom Numeric KPIs)

### Page 01 · Executive Overview
*5 Global Executive KPIs · 3D Bullet Train Bars · Locomotive Wheel Donut · Punctuality Speedometer · 24-Hour Commuter Wave*
![Page 1 Executive Overview](assets/screenshots/01_executive_overview.jpg)

### Page 02 · Route & Hub Intelligence
*4 Custom Numeric Hub KPIs (`31`, `7,742`, `£185,403`, `27.1%`) · Outbound vs Inbound Butterfly (`USERELATIONSHIP`) · Fare vs Delay 30m Matrix · First vs Standard Gap*
![Page 2 Route and Hub Intelligence](assets/screenshots/02_route_hub_intelligence.jpg)

### Page 03 · Operational Delays & Causes
*4 Custom Delay KPIs (`42.2 min`, `96,753`, `58.3%`, `5.9%`) · 60-Min Delay Stopwatches · 14:00 (164m) Pulse Skyline · 2% Cancellation Limit · 69% Controllable Loss*
![Page 3 Operational Delays](assets/screenshots/03_operational_delays.jpg)

### Page 04 · Commercial Revenue & Pricing
*4 Custom Commercial KPIs (`£741,921`, `£703,219`, `20.1%`, `£23.44`) · National Rail Boarding Passes · Gross-to-Net Waterfall · 80/20 Hub Pareto (`84%` in Top 6)*
![Page 4 Commercial Revenue](assets/screenshots/04_commercial_revenue.jpg)

### Page 05 · Corridors & Journey Duration
*4 Custom Corridor KPIs (`64`, `71.2 min`, `17.4%`, `80.1%`) · Top O-D Corridors · Duration vs Fare & Delay Combo · Risk Quadrant · Longest vs Highest-Fare Routes*
![Page 5 Corridors and Duration](assets/screenshots/05_corridors_duration.jpg)

### Page 06 · Refund Forensics & Network Rhythm
*4 Custom Forensic KPIs (`£38,702`, `£34.62`, `69.0%`, `74.2%`) · Channel × Payment Leakage Matrix · Delay vs Claim Paradox · Delayed vs Cancelled Tornado · Midday 84.8% Dip*
![Page 6 Refund Forensics](assets/screenshots/06_refund_forensics.jpg)

### Drill-Through · Station Deep-Dive
*One-click contextual 31-station audit pairing Ridership Track, Delay Stopwatch, Ticket Mix Passes, and Gross-to-Net Bridge*
![Station Deep-Dive](assets/screenshots/07_station_deepdive.jpg)

---

## 📅 Project Planning & Stakeholder Governance

### 8-Week Execution Timeline (Gantt)
![Team 4 8-Week Execution Schedule](assets/screenshots/08_project_gantt_timeline.png)

### Mendelow Power / Interest Stakeholder Matrix
![Mendelow Power Interest Stakeholder Matrix](assets/screenshots/09_stakeholder_grid.png)

---

## 🗄️ Architecture & Repository Structure

```text
UK-Train-Rides/
├── index.html                                # 1:1 Responsive Interactive Web App (GitHub Pages)
├── 01_Dataset_CSV/                           # Fact_Transactions (31,653 rows) + 6 Dimension CSVs
├── 02_SQL_Server_Database/                   # DepiTrainUKTeam4.bak, Star Schema DDL, Role-Playing Keys & KPI Validation SQL
├── 03_PowerBI_Dashboard/                     # UK_Rail_Executive_Intelligence_v5.1_SharpSVG_NumericKPIs.pbix + Boost script
├── 04_Design_Assets_and_Deneb_Specs/         # Midnight Liquid Glass Theme JSON + All 49 Vector SVG Deneb Specs
├── 05_Documentation/                         # Official DEPI Stakeholder Doc (PDF/HTML), DAX Ref, Team Guide & Video Script
└── assets/screenshots/                       # All 10 high-resolution Power BI & Project Planning visuals
```

---

## 👥 Team 4 — Ownership & Contributions

| Member | Role & Project Ownership |
| :--- | :--- |
| **Hessin Taha** *(Team Leader)* | **Pages 1 & 2** (`Executive Overview`, `Route & Hub Intelligence`), `Landing Page`, `Station Deep-Dive`, **Full Dashboard UI/UX Design & Midnight Liquid Glass Theme** (3+3 navigation, custom numeric SVG KPI ribbons, Deneb SVG visuals), 1:1 Responsive Web App (`index.html`), SQL Server Co-Lead, **Executive Presentation & Final Defense Lead** (leading the final presentation, defense, and Q&A). |
| **Salma Sameh** | **Page 3** (`Operational Delays & Causes`) + Data Cleaning & Delay Reason Standardization. |
| **Ganna Amir** | **Page 4** (`Commercial Revenue & Pricing`) + 17 Governed DAX Semantic Measures & Documentation Lead. |
| **Yassin Athula** | **Page 5** (`Corridors & Journey Duration`) + SQL Server Star Schema Engineering (`DepiTrainUKTeam4`). |
| **Ziad Emam** | **Page 6** (`Refund Forensics & Network Rhythm`). |

**Supervising Instructor:** Eng. Mohamed Ahmed Saad — Digital Egypt Pioneers Initiative (DEPI) Data Analytics Track.

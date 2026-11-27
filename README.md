# UK Railway Analytics — DEPI Graduation Project (Team 4)

An end-to-end Business Intelligence and Data Analytics solution analyzing **31,653 UK National Rail journeys** across major British hubs, built with **SQL Server (Star Schema)**, **Power BI (17 Core DAX Measures)**, and **Custom Deneb (Vega / Vega-Lite) Liquid Glass Visualizations**.

## Project Folder Structure

| Folder | Description |
|---|---|
| `01_Dataset_CSV/` | Clean Star Schema source files (1 Fact CSV + 6 Dimension CSVs) ready for SQL Server or Power BI import. |
| `02_SQL_Server_Database/` | Full SQL Server database backup (`.bak`), reproducible schema build script, and live validation & business KPI queries. |
| `03_PowerBI_Dashboard/` | Final Power BI Liquid Glass interactive dashboard (`.pbix`), base DAX data model backup, and standalone HTML web preview. |
| `04_Design_Assets_and_Deneb_Specs/` | Power BI Theme JSON, 3D Team 4 cover screen, lightweight blurred wallpaper, and all 31 Deneb Vega/Vega-Lite JSON specs. |
| `05_Documentation/` | Data Model reference, DAX Measures reference, and illustrated step-by-step Power BI Liquid Glass setup guide (`.docx`). |

## Key Highlights
- **Data Architecture**: Star Schema (`Fact_Transactions` + 6 Dimensions + 11 Role-Playing Foreign Keys).
- **Dashboard Pages**: 3D Team 4 Cover Screen, Executive Overview, Route Intelligence, Operational Delays, Commercial Revenue, Station Deep-Dive (Drill-Through), and Custom Station Tooltip.
- **Database Name**: `DepiTrainUKTeam4`

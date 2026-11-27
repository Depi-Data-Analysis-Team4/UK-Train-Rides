# UK Railway Analytics | DEPI Graduation Project – Team 4

An end-to-end Business Intelligence project exploring UK railway journeys, ticket transactions, route performance, delays, cancellations, refunds, and revenue. The project combines a cleaned Star Schema dataset, SQL Server analysis, and an interactive Power BI dashboard with custom Deneb (Vega/Vega-Lite) visuals.

> **Project status:** The repository is organized under `UK_Railway_Analytics_Team4_Project/`. Current dashboard, data, SQL, design, and documentation deliverables are maintained there.

## Project Overview

- **Dataset:** 31,653 railway transactions, with one fact table and six dimension tables.
- **Data model:** Star Schema with role-playing keys for journey dates/times and station roles.
- **Database:** Microsoft SQL Server.
- **Reporting:** Power BI, DAX, and custom Deneb JSON visual specifications.
- **Design:** Liquid Glass-inspired report theme, custom cover screen, and railway background assets.

## Repository Structure

```text
UK-Train-Rides/
├── README.md
└── UK_Railway_Analytics_Team4_Project/
    ├── 01_Dataset_CSV/
    ├── 02_SQL_Server_Database/
    ├── 03_PowerBI_Dashboard/
    ├── 04_Design_Assets_and_Deneb_Specs/
    ├── 05_Documentation/
    └── 06_Screenshots/
```

| Folder | Contents |
|---|---|
| `01_Dataset_CSV` | Cleaned fact and dimension CSV files. |
| `02_SQL_Server_Database` | SQL Server schema/build scripts and validation/KPI queries. |
| `03_PowerBI_Dashboard` | Final Power BI report, base data model, and interactive web preview. |
| `04_Design_Assets_and_Deneb_Specs` | Report theme, cover/background assets, and Deneb JSON specifications. |
| `05_Documentation` | Data model, DAX measures, setup guide, and team contribution notes. |
| `06_Screenshots` | Screenshot index and planned page-by-page visual evidence. The screenshot image files still need to be committed. |

## Project Workflow

1. **Data preparation:** Clean and standardize the source data, then export the fact and dimension tables as CSV.
2. **Data modeling:** Structure the cleaned data as a Star Schema with defined keys and relationships.
3. **SQL Server:** Build the database tables and run validation and KPI queries.
4. **Power BI modeling:** Import the model, establish relationships, and define the core DAX measures.
5. **Dashboard and visualization:** Design report pages and create custom Deneb JSON visuals for executive performance, routes, delays, and revenue.
6. **Documentation and delivery:** Document the model, measures, setup process, and capture report screenshots.

## Dashboard Pages

- Executive Overview
- Route Intelligence
- Operational Delays
- Commercial Revenue
- Station Deep-Dive (Drill-Through)
- Custom Station Tooltip
- Interactive HTML preview

## Team and Contributions

| Team Member | Contribution |
|---|---|
| **Hussein Taha** | Team Leader; Power BI dashboard and visualization work, including Deneb JSON specifications and visual implementation. Also contributed to SQL Server work. |
| **Yassin Athula** | SQL Server database and SQL analysis, in collaboration with Hussein Taha. |
| **Salma Sameh** | Data cleaning and preparation. |
| **Ganna Amir** | Project documentation, based on the team lead's current contribution notes. |
| **Ziad Emam** | Contribution details not yet specified in the information provided. |

> This summary reflects the assignments communicated by the team lead. Confirm any additional responsibilities with the team before final submission. No member is described as having made no contribution without explicit confirmation.

Full contribution notes: [Team Contributions](UK_Railway_Analytics_Team4_Project/05_Documentation/TEAM_CONTRIBUTIONS.md).

## Deliverables

- Cleaned Star Schema CSV files
- SQL Server scripts and validation/KPI queries
- Power BI report and base data model
- Deneb Vega/Vega-Lite JSON specifications
- Power BI theme and background assets
- Data model and DAX references
- Dashboard setup guide
- Screenshot index and HTML preview

## How to Use

1. Start with `01_Dataset_CSV/README.md` to understand the exported tables.
2. Review the SQL scripts in `02_SQL_Server_Database/` to build and validate the database.
3. Open the final report in `03_PowerBI_Dashboard/` using Power BI Desktop.
4. Use the Deneb specifications and theme files in `04_Design_Assets_and_Deneb_Specs/` when reviewing or rebuilding visuals.
5. Refer to `05_Documentation/` for the data model, DAX measures, setup instructions, and contribution notes.
6. Check `06_Screenshots/README.md` for the screenshot index. Image uploads are pending.

## Team

**DEPI Data Analysis Track | Team 4**  
Project: **UK Railway Analytics**

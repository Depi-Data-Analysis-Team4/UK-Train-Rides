# 02 — SQL Server Database (`DepiTrainUKTeam4`)

Relational Star Schema storage, build scripts, and live KPI validation queries for Microsoft SQL Server.

| File | Description |
|---|---|
| `01_UK_Railway_Schema_Build_Script.sql` | Reproducible SQL Server build script (Staging → CSV Bulk Import → Typed Star Schema → 11 Foreign Keys → QA checks). |
| `02_UK_Railway_Validation_and_KPIs.sql` | Live validation & business Q&A script run directly on `DepiTrainUKTeam4` to cross-verify Power BI KPIs. |
| `UK_Railway_SQL_Master_Final.sql` | Consolidated master SQL validation & KPI verification script for `DepiTrainUKTeam4`. |
| `DepiTrainUKTeam4.bak` | Full 53 MB SQL Server database backup snapshot containing all 7 populated tables and 11 active Foreign Keys. |

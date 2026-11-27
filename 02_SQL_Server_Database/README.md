# 02 — SQL Server Database (`DepiTrainUKTeam4`)

All SQL Server relational storage, backup, schema, and validation scripts for the project.

| File | Description |
|---|---|
| `DepiTrainUKTeam4.bak` | Complete SQL Server database backup snapshot containing all 7 populated tables and 11 active Foreign Keys. Restore in SSMS via *Databases → Restore Database*. |
| `01_UK_Railway_Schema_Build_Script.sql` | Reproducible schema build script (Staging → CSV Bulk Import → Typed Tables → 11 Foreign Keys → QA checks) for building the database from scratch on a clean server. |
| `02_UK_Railway_Validation_and_KPIs.sql` | Clean live script to run directly on `DepiTrainUKTeam4`: verifies row counts, all 11 Foreign Keys, data quality, and 5 core business questions matching Power BI KPIs. |

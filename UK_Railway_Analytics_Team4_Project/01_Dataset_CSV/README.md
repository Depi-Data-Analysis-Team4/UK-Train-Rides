# 01 — Dataset CSV (Star Schema Source Files)

Clean, normalized CSV tables exported after data preparation and ready for SQL Server or Power BI ingestion.

| File | Role | Row Count | Description |
|---|---|---:|---|
| `Fact_Transactions.csv` | Fact Table | 31,653 | Ticket-level railway transactions (Price, DelayMinutes, Status & Refund flags, 11 Foreign Keys). |
| `Dim_Date.csv` | Dimension | 183 | Calendar dimension (DateKey, Year, Quarter, Month, Day, Weekend flag). |
| `Dim_Time.csv` | Dimension | 86,401 | Second-level time dimension including `-1` (`Not Applicable`) and Peak Hour flags. |
| `Dim_Station.csv` | Dimension | 31 | Standardized UK railway station names and normalization metadata. |
| `Dim_Ticket.csv` | Dimension | 24 | Ticket types (Advance, Off-Peak, Anytime), classes (Standard, First Class), and Railcards. |
| `Dim_Purchase.csv` | Dimension | 6 | Purchase channels (Online, Station) and payment methods (Credit, Contactless, Debit). |
| `Dim_JourneyStatus.csv` | Dimension | 17 | Journey outcome (On Time, Delayed, Cancelled), standardized delay reasons, and delay categories. |

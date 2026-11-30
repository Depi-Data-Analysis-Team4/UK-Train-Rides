-- =====================================================================
-- UK Railway Analytics - DEPI Graduation Project (Team 4)
-- Database: DepiTrainUKTeam4 (Star Schema: 6 Dimensions + 1 Fact Table)
-- Purpose : Verify Star Schema integrity (Tables, Row Counts, 11 FKs)
--           and validate core KPIs & Business Questions against Power BI.
-- =====================================================================

USE DepiTrainUKTeam4;
GO


-- ---------------------------------------------------------------------
-- STEP 1: Verify Star Schema Row Counts (7 Tables)
-- Expected: Fact=31653, Date=183, Time=86401, Station=31,
--           Ticket=24, Purchase=6, Status=17
-- ---------------------------------------------------------------------
SELECT 'Fact_Transactions' AS TableName, COUNT(*) AS TotalRows FROM dbo.Fact_Transactions
UNION ALL SELECT 'Dim_Date',          COUNT(*) FROM dbo.Dim_Date
UNION ALL SELECT 'Dim_Time',          COUNT(*) FROM dbo.Dim_Time
UNION ALL SELECT 'Dim_Station',       COUNT(*) FROM dbo.Dim_Station
UNION ALL SELECT 'Dim_Ticket',        COUNT(*) FROM dbo.Dim_Ticket
UNION ALL SELECT 'Dim_Purchase',      COUNT(*) FROM dbo.Dim_Purchase
UNION ALL SELECT 'Dim_JourneyStatus', COUNT(*) FROM dbo.Dim_JourneyStatus;


-- ---------------------------------------------------------------------
-- STEP 2: Verify All 11 Foreign Keys & Fact Data Quality
-- ---------------------------------------------------------------------
SELECT
    name AS ForeignKeyName,
    OBJECT_NAME(referenced_object_id) AS ReferencedDimension,
    is_disabled AS IsDisabled
FROM sys.foreign_keys
WHERE parent_object_id = OBJECT_ID('dbo.Fact_Transactions')
ORDER BY name;

SELECT
    COUNT(*) AS TotalRows,
    COUNT(DISTINCT TransactionID) AS UniqueTransactions,
    SUM(CASE WHEN Price < 0 THEN 1 ELSE 0 END) AS NegativePrices
FROM dbo.Fact_Transactions;


-- ---------------------------------------------------------------------
-- STEP 3: Business Questions & KPI Validation (Matches Power BI)
-- ---------------------------------------------------------------------

-- Q1: Executive KPIs (Tickets, On-Time %, Cancellation %, Gross, Refunds, Net)
SELECT
    COUNT(*) AS TotalTickets,
    ROUND(100.0 * SUM(CAST(IsOnTime AS INT)) / COUNT(*), 2) AS OnTimePct,
    ROUND(100.0 * SUM(CAST(IsCancelled AS INT)) / COUNT(*), 2) AS CancellationPct,
    SUM(Price) AS GrossSales,
    SUM(CASE WHEN RefundRequestIndicator = 1 THEN Price ELSE 0 END) AS TotalRefunds,
    SUM(Price) - SUM(CASE WHEN RefundRequestIndicator = 1 THEN Price ELSE 0 END) AS NetRevenue,
    ROUND(AVG(Price), 2) AS AvgTicketPrice
FROM dbo.Fact_Transactions;

-- Q2: Top 5 Busiest Arrival Stations & Punctuality
SELECT TOP 5
    s.StationName,
    COUNT(*) AS TotalTickets,
    SUM(f.Price) AS TotalSales,
    ROUND(100.0 * SUM(CAST(f.IsOnTime AS INT)) / COUNT(*), 2) AS OnTimePct
FROM dbo.Fact_Transactions f
JOIN dbo.Dim_Station s ON f.ArrivalStationKey = s.StationKey
GROUP BY s.StationName
ORDER BY TotalTickets DESC;

-- Q3: Revenue Breakdown by Ticket Type (Advance / Off-Peak / Anytime)
SELECT
    t.TicketType,
    COUNT(*) AS TicketsSold,
    SUM(f.Price) AS RecordedSales,
    ROUND(AVG(f.Price), 2) AS AvgFare
FROM dbo.Fact_Transactions f
JOIN dbo.Dim_Ticket t ON f.TicketKey = t.TicketKey
GROUP BY t.TicketType
ORDER BY RecordedSales DESC;

-- Q4: Top Operational Delay Reasons & Refund Losses
SELECT
    js.DelayCategory,
    js.DelayReasonStandardized,
    SUM(CAST(f.IsDelayed AS INT)) AS DelayedTickets,
    SUM(CASE WHEN f.RefundRequestIndicator = 1 THEN f.Price ELSE 0 END) AS RefundLoss
FROM dbo.Fact_Transactions f
JOIN dbo.Dim_JourneyStatus js ON f.StatusKey = js.StatusKey
WHERE js.JourneyStatus <> 'On Time'
GROUP BY js.DelayCategory, js.DelayReasonStandardized
ORDER BY RefundLoss DESC;

-- Q5: Sales by Purchase Channel & Payment Method
SELECT
    p.PurchaseType,
    p.PaymentMethod,
    COUNT(*) AS TotalTickets,
    SUM(f.Price) AS RecordedSales
FROM dbo.Fact_Transactions f
JOIN dbo.Dim_Purchase p ON f.PurchaseKey = p.PurchaseKey
GROUP BY p.PurchaseType, p.PaymentMethod
ORDER BY RecordedSales DESC;
GO
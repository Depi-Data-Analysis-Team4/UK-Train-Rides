/*
===============================================================================
UK RAILWAY GRADUATION PROJECT
SQL SERVER DATABASE BUILD + DATA IMPORT + RELATIONSHIPS + VALIDATION
Target database: DepiTrainUKTeam4
===============================================================================

IMPORTANT
---------
This is a consolidated, reproducible SQL script based on the final table
structure and validation results recorded for the project.

The original Fact_Transactions table was imported through SSMS Import Flat
File. The six Dimension tables were imported from CSV staging files. This
master script consolidates those steps into one repeatable SQL workflow.

RUNNING SAFELY
--------------
1. Extract Fact_Transactions.csv and the six Dim_*.csv files into:
   C:\SQLImport\UKRailway\
2. Edit @Folder below if you use a different folder.
3. Run this script ONLY against a NEW, EMPTY database named
   DepiTrainUKTeam4, or change the database name below.
4. Do NOT run it over the populated database that already contains the tables.
   It intentionally stops if any target table already exists.
5. SQL Server Database Engine service account needs READ access to the folder.

Files expected in @Folder:
   Fact_Transactions.csv
   Dim_Date.csv
   Dim_Time.csv
   Dim_Station.csv
   Dim_Ticket.csv
   Dim_Purchase.csv
   Dim_JourneyStatus.csv

Data preparation/cleaning was performed in R before SQL import.
SQL is used here for relational storage, constraints, and validation.
*/

USE [DepiTrainUKTeam4];
GO

SET NOCOUNT ON;
SET XACT_ABORT ON;
GO

DECLARE @Folder nvarchar(4000) = N'C:\SQLImport\UKRailway';
DECLARE @sql nvarchar(max);

-- Safety guard: do not overwrite an existing project database structure.
IF OBJECT_ID(N'dbo.Fact_Transactions', N'U') IS NOT NULL
 OR OBJECT_ID(N'dbo.Dim_Date', N'U') IS NOT NULL
 OR OBJECT_ID(N'dbo.Dim_Time', N'U') IS NOT NULL
 OR OBJECT_ID(N'dbo.Dim_Station', N'U') IS NOT NULL
 OR OBJECT_ID(N'dbo.Dim_Ticket', N'U') IS NOT NULL
 OR OBJECT_ID(N'dbo.Dim_Purchase', N'U') IS NOT NULL
 OR OBJECT_ID(N'dbo.Dim_JourneyStatus', N'U') IS NOT NULL
BEGIN
    THROW 50001, 'Target tables already exist. This build script is for a NEW EMPTY database only. Do not rerun over the populated project database.', 1;
END;
GO

/*=============================================================================
  SECTION 1 - STAGING TABLES
  CSV columns are first loaded as text to avoid import type inference problems.
=============================================================================*/
CREATE TABLE dbo.Stage_Fact_Transactions (
    TransactionID nvarchar(100),
    PurchaseDateKey nvarchar(100),
    JourneyDateKey nvarchar(100),
    PurchaseTimeKey nvarchar(100),
    DepartureTimeKey nvarchar(100),
    ArrivalTimeKey nvarchar(100),
    ActualArrivalTimeKey nvarchar(100),
    DepartureStationKey nvarchar(100),
    ArrivalStationKey nvarchar(100),
    TicketKey nvarchar(100),
    PurchaseKey nvarchar(100),
    StatusKey nvarchar(100),
    Price nvarchar(100),
    DelayMinutes nvarchar(100),
    TicketCount nvarchar(100),
    RefundRequestIndicator nvarchar(100),
    IsOnTime nvarchar(100),
    IsDelayed nvarchar(100),
    IsCancelled nvarchar(100)
);

CREATE TABLE dbo.Stage_Dim_Date (
    DateKey nvarchar(100), FullDate nvarchar(100), [Year] nvarchar(100),
    [Quarter] nvarchar(100), MonthNumber nvarchar(100), MonthName nvarchar(100),
    [Day] nvarchar(100), DayName nvarchar(100), DayOfWeek nvarchar(100),
    WeekNumber nvarchar(100), IsWeekend nvarchar(100)
);

CREATE TABLE dbo.Stage_Dim_Time (
    TimeKey nvarchar(100), FullTime nvarchar(100), [Hour] nvarchar(100),
    [Minute] nvarchar(100), [Second] nvarchar(100), TimePeriod nvarchar(100),
    PartOfDay nvarchar(100), IsPeakClockWindow nvarchar(100),
    IsStandardPeakHour nvarchar(100), PeakWindowDescription nvarchar(500)
);

CREATE TABLE dbo.Stage_Dim_Station (
    StationKey nvarchar(100), StationName nvarchar(300),
    OriginalStationDesignation nvarchar(300), IsNormalized nvarchar(100),
    NormalizationAssumption nvarchar(1000)
);

CREATE TABLE dbo.Stage_Dim_Ticket (
    TicketKey nvarchar(100), TicketType nvarchar(200), TicketClass nvarchar(200),
    Railcard nvarchar(200), RailcardDiscountPct nvarchar(100),
    TicketTypeDiscountPct nvarchar(100)
);

CREATE TABLE dbo.Stage_Dim_Purchase (
    PurchaseKey nvarchar(100), PurchaseType nvarchar(200), PaymentMethod nvarchar(200)
);

CREATE TABLE dbo.Stage_Dim_JourneyStatus (
    StatusKey nvarchar(100), JourneyStatus nvarchar(200),
    DelayReasonRaw nvarchar(300), DelayReasonStandardized nvarchar(300),
    DelayCategory nvarchar(200), NormalizationType nvarchar(300)
);
GO

/*=============================================================================
  SECTION 2 - CSV DATA IMPORT
  FIRSTROW=2 skips headers. UTF-8 code page is used for text dimensions.
=============================================================================*/
DECLARE @Folder nvarchar(4000) = N'C:\SQLImport\UKRailway';
DECLARE @sql nvarchar(max);

SET @sql = N'BULK INSERT dbo.Stage_Fact_Transactions FROM ''' +
    REPLACE(@Folder + N'\Fact_Transactions.csv', '''', '''''') +
    N''' WITH (FORMAT=''CSV'', FIRSTROW=2, CODEPAGE=''65001'', FIELDQUOTE=''"'', ROWTERMINATOR=''0x0a'', TABLOCK);';
EXEC sys.sp_executesql @sql;

SET @sql = N'BULK INSERT dbo.Stage_Dim_Date FROM ''' +
    REPLACE(@Folder + N'\Dim_Date.csv', '''', '''''') +
    N''' WITH (FORMAT=''CSV'', FIRSTROW=2, CODEPAGE=''65001'', FIELDQUOTE=''"'', ROWTERMINATOR=''0x0a'', TABLOCK);';
EXEC sys.sp_executesql @sql;

SET @sql = N'BULK INSERT dbo.Stage_Dim_Time FROM ''' +
    REPLACE(@Folder + N'\Dim_Time.csv', '''', '''''') +
    N''' WITH (FORMAT=''CSV'', FIRSTROW=2, CODEPAGE=''65001'', FIELDQUOTE=''"'', ROWTERMINATOR=''0x0a'', TABLOCK);';
EXEC sys.sp_executesql @sql;

SET @sql = N'BULK INSERT dbo.Stage_Dim_Station FROM ''' +
    REPLACE(@Folder + N'\Dim_Station.csv', '''', '''''') +
    N''' WITH (FORMAT=''CSV'', FIRSTROW=2, CODEPAGE=''65001'', FIELDQUOTE=''"'', ROWTERMINATOR=''0x0a'', TABLOCK);';
EXEC sys.sp_executesql @sql;

SET @sql = N'BULK INSERT dbo.Stage_Dim_Ticket FROM ''' +
    REPLACE(@Folder + N'\Dim_Ticket.csv', '''', '''''') +
    N''' WITH (FORMAT=''CSV'', FIRSTROW=2, CODEPAGE=''65001'', FIELDQUOTE=''"'', ROWTERMINATOR=''0x0a'', TABLOCK);';
EXEC sys.sp_executesql @sql;

SET @sql = N'BULK INSERT dbo.Stage_Dim_Purchase FROM ''' +
    REPLACE(@Folder + N'\Dim_Purchase.csv', '''', '''''') +
    N''' WITH (FORMAT=''CSV'', FIRSTROW=2, CODEPAGE=''65001'', FIELDQUOTE=''"'', ROWTERMINATOR=''0x0a'', TABLOCK);';
EXEC sys.sp_executesql @sql;

SET @sql = N'BULK INSERT dbo.Stage_Dim_JourneyStatus FROM ''' +
    REPLACE(@Folder + N'\Dim_JourneyStatus.csv', '''', '''''') +
    N''' WITH (FORMAT=''CSV'', FIRSTROW=2, CODEPAGE=''65001'', FIELDQUOTE=''"'', ROWTERMINATOR=''0x0a'', TABLOCK);';
EXEC sys.sp_executesql @sql;
GO

/*=============================================================================
  SECTION 3 - FINAL DIMENSION TABLES
=============================================================================*/
CREATE TABLE dbo.Dim_Date (
    DateKey int NOT NULL,
    FullDate date NOT NULL,
    [Year] smallint NOT NULL,
    [Quarter] varchar(2) NOT NULL,
    MonthNumber tinyint NOT NULL,
    MonthName nvarchar(20) NOT NULL,
    [Day] tinyint NOT NULL,
    DayName nvarchar(12) NOT NULL,
    DayOfWeek tinyint NOT NULL,
    WeekNumber tinyint NOT NULL,
    IsWeekend nvarchar(10) NOT NULL,
    CONSTRAINT PK_Dim_Date PRIMARY KEY (DateKey)
);

CREATE TABLE dbo.Dim_Time (
    TimeKey int NOT NULL,
    FullTime nvarchar(30) NOT NULL,
    [Hour] tinyint NULL,
    [Minute] tinyint NULL,
    [Second] tinyint NULL,
    TimePeriod nvarchar(30) NOT NULL,
    PartOfDay nvarchar(50) NOT NULL,
    IsPeakClockWindow nvarchar(20) NOT NULL,
    IsStandardPeakHour nvarchar(20) NOT NULL,
    PeakWindowDescription nvarchar(300) NOT NULL,
    CONSTRAINT PK_Dim_Time PRIMARY KEY (TimeKey)
);

CREATE TABLE dbo.Dim_Station (
    StationKey tinyint NOT NULL,
    StationName nvarchar(200) NOT NULL,
    OriginalStationDesignation nvarchar(200) NOT NULL,
    IsNormalized nvarchar(10) NOT NULL,
    NormalizationAssumption nvarchar(500) NOT NULL,
    CONSTRAINT PK_Dim_Station PRIMARY KEY (StationKey)
);

CREATE TABLE dbo.Dim_Ticket (
    TicketKey tinyint NOT NULL,
    TicketType nvarchar(100) NOT NULL,
    TicketClass nvarchar(100) NOT NULL,
    Railcard nvarchar(100) NOT NULL,
    RailcardDiscountPct decimal(9,2) NULL,
    TicketTypeDiscountPct decimal(9,2) NULL,
    CONSTRAINT PK_Dim_Ticket PRIMARY KEY (TicketKey)
);

CREATE TABLE dbo.Dim_Purchase (
    PurchaseKey tinyint NOT NULL,
    PurchaseType nvarchar(100) NOT NULL,
    PaymentMethod nvarchar(100) NOT NULL,
    CONSTRAINT PK_Dim_Purchase PRIMARY KEY (PurchaseKey)
);

CREATE TABLE dbo.Dim_JourneyStatus (
    StatusKey tinyint NOT NULL,
    JourneyStatus nvarchar(100) NOT NULL,
    DelayReasonRaw nvarchar(150) NOT NULL,
    DelayReasonStandardized nvarchar(150) NOT NULL,
    DelayCategory nvarchar(100) NOT NULL,
    NormalizationType nvarchar(150) NOT NULL,
    CONSTRAINT PK_Dim_JourneyStatus PRIMARY KEY (StatusKey)
);
GO

/*=============================================================================
  SECTION 4 - LOAD FINAL DIMENSION TABLES FROM STAGING
=============================================================================*/
INSERT dbo.Dim_Date
SELECT TRY_CONVERT(int, DateKey), TRY_CONVERT(date, FullDate, 23),
       TRY_CONVERT(smallint, [Year]), [Quarter],
       TRY_CONVERT(tinyint, MonthNumber), MonthName,
       TRY_CONVERT(tinyint, [Day]), DayName,
       TRY_CONVERT(tinyint, DayOfWeek), TRY_CONVERT(tinyint, WeekNumber),
       IsWeekend
FROM dbo.Stage_Dim_Date;

INSERT dbo.Dim_Time
SELECT TRY_CONVERT(int, TimeKey), FullTime,
       TRY_CONVERT(tinyint, NULLIF([Hour], '')),
       TRY_CONVERT(tinyint, NULLIF([Minute], '')),
       TRY_CONVERT(tinyint, NULLIF([Second], '')),
       TimePeriod, PartOfDay, IsPeakClockWindow,
       IsStandardPeakHour, PeakWindowDescription
FROM dbo.Stage_Dim_Time;

INSERT dbo.Dim_Station
SELECT TRY_CONVERT(tinyint, StationKey), StationName,
       OriginalStationDesignation, IsNormalized, NormalizationAssumption
FROM dbo.Stage_Dim_Station;

INSERT dbo.Dim_Ticket
SELECT TRY_CONVERT(tinyint, TicketKey), TicketType, TicketClass, Railcard,
       TRY_CONVERT(decimal(9,2), NULLIF(RailcardDiscountPct, '')),
       TRY_CONVERT(decimal(9,2), NULLIF(TicketTypeDiscountPct, ''))
FROM dbo.Stage_Dim_Ticket;

INSERT dbo.Dim_Purchase
SELECT TRY_CONVERT(tinyint, PurchaseKey), PurchaseType, PaymentMethod
FROM dbo.Stage_Dim_Purchase;

INSERT dbo.Dim_JourneyStatus
SELECT TRY_CONVERT(tinyint, StatusKey), JourneyStatus, DelayReasonRaw,
       DelayReasonStandardized, DelayCategory, NormalizationType
FROM dbo.Stage_Dim_JourneyStatus;
GO

/*=============================================================================
  SECTION 5 - FINAL FACT TABLE
=============================================================================*/
CREATE TABLE dbo.Fact_Transactions (
    TransactionID nvarchar(50) NOT NULL,
    PurchaseDateKey int NOT NULL,
    JourneyDateKey int NOT NULL,
    PurchaseTimeKey int NOT NULL,
    DepartureTimeKey int NOT NULL,
    ArrivalTimeKey int NOT NULL,
    ActualArrivalTimeKey int NOT NULL,
    DepartureStationKey tinyint NOT NULL,
    ArrivalStationKey tinyint NOT NULL,
    TicketKey tinyint NOT NULL,
    PurchaseKey tinyint NOT NULL,
    StatusKey tinyint NOT NULL,
    Price decimal(18,10) NOT NULL,
    DelayMinutes float NULL,
    TicketCount tinyint NOT NULL,
    RefundRequestIndicator bit NOT NULL,
    IsOnTime bit NOT NULL,
    IsDelayed bit NOT NULL,
    IsCancelled bit NOT NULL,
    CONSTRAINT PK_Fact_Transactions PRIMARY KEY (TransactionID)
);
GO

INSERT dbo.Fact_Transactions
SELECT
    TransactionID,
    TRY_CONVERT(int, PurchaseDateKey),
    TRY_CONVERT(int, JourneyDateKey),
    TRY_CONVERT(int, PurchaseTimeKey),
    TRY_CONVERT(int, DepartureTimeKey),
    TRY_CONVERT(int, ArrivalTimeKey),
    TRY_CONVERT(int, ActualArrivalTimeKey),
    TRY_CONVERT(tinyint, DepartureStationKey),
    TRY_CONVERT(tinyint, ArrivalStationKey),
    TRY_CONVERT(tinyint, TicketKey),
    TRY_CONVERT(tinyint, PurchaseKey),
    TRY_CONVERT(tinyint, StatusKey),
    TRY_CONVERT(decimal(18,10), Price),
    TRY_CONVERT(float, NULLIF(DelayMinutes, '')),
    TRY_CONVERT(tinyint, TicketCount),
    TRY_CONVERT(bit, RefundRequestIndicator),
    TRY_CONVERT(bit, IsOnTime),
    TRY_CONVERT(bit, IsDelayed),
    TRY_CONVERT(bit, IsCancelled)
FROM dbo.Stage_Fact_Transactions;
GO

/*=============================================================================
  SECTION 6 - FOREIGN KEY RELATIONSHIPS (11)
  Fact table has role-playing date/time/station keys.
=============================================================================*/
ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_PurchaseDate
FOREIGN KEY (PurchaseDateKey) REFERENCES dbo.Dim_Date(DateKey);

ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_JourneyDate
FOREIGN KEY (JourneyDateKey) REFERENCES dbo.Dim_Date(DateKey);

ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_PurchaseTime
FOREIGN KEY (PurchaseTimeKey) REFERENCES dbo.Dim_Time(TimeKey);

ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_DepartureTime
FOREIGN KEY (DepartureTimeKey) REFERENCES dbo.Dim_Time(TimeKey);

ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_ArrivalTime
FOREIGN KEY (ArrivalTimeKey) REFERENCES dbo.Dim_Time(TimeKey);

ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_ActualArrivalTime
FOREIGN KEY (ActualArrivalTimeKey) REFERENCES dbo.Dim_Time(TimeKey);

ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_DepartureStation
FOREIGN KEY (DepartureStationKey) REFERENCES dbo.Dim_Station(StationKey);

ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_ArrivalStation
FOREIGN KEY (ArrivalStationKey) REFERENCES dbo.Dim_Station(StationKey);

ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_Ticket
FOREIGN KEY (TicketKey) REFERENCES dbo.Dim_Ticket(TicketKey);

ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_Purchase
FOREIGN KEY (PurchaseKey) REFERENCES dbo.Dim_Purchase(PurchaseKey);

ALTER TABLE dbo.Fact_Transactions ADD CONSTRAINT FK_Fact_Status
FOREIGN KEY (StatusKey) REFERENCES dbo.Dim_JourneyStatus(StatusKey);
GO

/*=============================================================================
  SECTION 7 - VALIDATION
=============================================================================*/

-- 7.1 Row counts. Expected values from the validated project load:
-- Fact=31653, Date=183, Time=86401, Station=31, Ticket=24, Purchase=6, Status=17.
SELECT 'Fact_Transactions' AS TableName, COUNT_BIG(*) AS TotalRows FROM dbo.Fact_Transactions
UNION ALL SELECT 'Dim_Date', COUNT_BIG(*) FROM dbo.Dim_Date
UNION ALL SELECT 'Dim_Time', COUNT_BIG(*) FROM dbo.Dim_Time
UNION ALL SELECT 'Dim_Station', COUNT_BIG(*) FROM dbo.Dim_Station
UNION ALL SELECT 'Dim_Ticket', COUNT_BIG(*) FROM dbo.Dim_Ticket
UNION ALL SELECT 'Dim_Purchase', COUNT_BIG(*) FROM dbo.Dim_Purchase
UNION ALL SELECT 'Dim_JourneyStatus', COUNT_BIG(*) FROM dbo.Dim_JourneyStatus
ORDER BY TableName;

-- 7.2 Orphan checks for all 11 relationships. Every OrphanRows value should be 0.
SELECT 'PurchaseDateKey -> Dim_Date' AS RelationshipName, COUNT_BIG(*) AS OrphanRows
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_Date d ON f.PurchaseDateKey=d.DateKey
WHERE d.DateKey IS NULL
UNION ALL
SELECT 'JourneyDateKey -> Dim_Date', COUNT_BIG(*)
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_Date d ON f.JourneyDateKey=d.DateKey
WHERE d.DateKey IS NULL
UNION ALL
SELECT 'PurchaseTimeKey -> Dim_Time', COUNT_BIG(*)
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_Time d ON f.PurchaseTimeKey=d.TimeKey
WHERE d.TimeKey IS NULL
UNION ALL
SELECT 'DepartureTimeKey -> Dim_Time', COUNT_BIG(*)
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_Time d ON f.DepartureTimeKey=d.TimeKey
WHERE d.TimeKey IS NULL
UNION ALL
SELECT 'ArrivalTimeKey -> Dim_Time', COUNT_BIG(*)
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_Time d ON f.ArrivalTimeKey=d.TimeKey
WHERE d.TimeKey IS NULL
UNION ALL
SELECT 'ActualArrivalTimeKey -> Dim_Time', COUNT_BIG(*)
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_Time d ON f.ActualArrivalTimeKey=d.TimeKey
WHERE d.TimeKey IS NULL
UNION ALL
SELECT 'DepartureStationKey -> Dim_Station', COUNT_BIG(*)
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_Station d ON f.DepartureStationKey=d.StationKey
WHERE d.StationKey IS NULL
UNION ALL
SELECT 'ArrivalStationKey -> Dim_Station', COUNT_BIG(*)
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_Station d ON f.ArrivalStationKey=d.StationKey
WHERE d.StationKey IS NULL
UNION ALL
SELECT 'TicketKey -> Dim_Ticket', COUNT_BIG(*)
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_Ticket d ON f.TicketKey=d.TicketKey
WHERE d.TicketKey IS NULL
UNION ALL
SELECT 'PurchaseKey -> Dim_Purchase', COUNT_BIG(*)
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_Purchase d ON f.PurchaseKey=d.PurchaseKey
WHERE d.PurchaseKey IS NULL
UNION ALL
SELECT 'StatusKey -> Dim_JourneyStatus', COUNT_BIG(*)
FROM dbo.Fact_Transactions f LEFT JOIN dbo.Dim_JourneyStatus d ON f.StatusKey=d.StatusKey
WHERE d.StatusKey IS NULL;

-- 7.3 Verify that all 11 foreign keys exist and are enabled/trusted.
SELECT
    fk.name AS ForeignKeyName,
    OBJECT_NAME(fk.parent_object_id) AS FactTable,
    OBJECT_NAME(fk.referenced_object_id) AS DimensionTable,
    fk.is_disabled AS IsDisabled,
    fk.is_not_trusted AS IsNotTrusted
FROM sys.foreign_keys fk
WHERE fk.parent_object_id = OBJECT_ID(N'dbo.Fact_Transactions')
ORDER BY fk.name;

-- 7.4 Verify primary keys.
SELECT
    OBJECT_NAME(i.object_id) AS TableName,
    c.name AS PrimaryKeyColumn,
    i.name AS PrimaryKeyName
FROM sys.indexes i
JOIN sys.index_columns ic
  ON i.object_id=ic.object_id AND i.index_id=ic.index_id
JOIN sys.columns c
  ON ic.object_id=c.object_id AND ic.column_id=c.column_id
WHERE i.is_primary_key=1
  AND i.object_id IN (
    OBJECT_ID(N'dbo.Fact_Transactions'),
    OBJECT_ID(N'dbo.Dim_Date'),
    OBJECT_ID(N'dbo.Dim_Time'),
    OBJECT_ID(N'dbo.Dim_Station'),
    OBJECT_ID(N'dbo.Dim_Ticket'),
    OBJECT_ID(N'dbo.Dim_Purchase'),
    OBJECT_ID(N'dbo.Dim_JourneyStatus')
  )
ORDER BY TableName;

-- 7.5 Quick data-quality checks for required keys and duplicate transaction IDs.
SELECT
    COUNT_BIG(*) AS FactRows,
    COUNT_BIG(DISTINCT TransactionID) AS DistinctTransactionIDs,
    SUM(CASE WHEN TransactionID IS NULL THEN 1 ELSE 0 END) AS NullTransactionIDs,
    SUM(CASE WHEN Price < 0 THEN 1 ELSE 0 END) AS NegativePriceRows
FROM dbo.Fact_Transactions;
GO

/*=============================================================================
  SECTION 8 - OPTIONAL CLEANUP
  Keep staging tables during QA. After successful validation, they can be
  removed with the statements below if the team does not need raw import copies.
=============================================================================*/
-- DROP TABLE dbo.Stage_Fact_Transactions;
-- DROP TABLE dbo.Stage_Dim_Date;
-- DROP TABLE dbo.Stage_Dim_Time;
-- DROP TABLE dbo.Stage_Dim_Station;
-- DROP TABLE dbo.Stage_Dim_Ticket;
-- DROP TABLE dbo.Stage_Dim_Purchase;
-- DROP TABLE dbo.Stage_Dim_JourneyStatus;
-- GO

/*
END OF MASTER SCRIPT

NOTE ON THE EXISTING PROJECT DATABASE:
The screenshots from the completed SSMS work showed:
- Fact_Transactions: 31,653 rows
- Dim_Date: 183 rows
- Dim_Time: 86,401 rows
- Dim_Station: 31 rows
- Dim_Ticket: 24 rows
- Dim_Purchase: 6 rows
- Dim_JourneyStatus: 17 rows
- 11 Foreign Keys, enabled and trusted
- 0 orphan rows across the 11 checked relationships

The current populated database should be backed up from SSMS using Tasks >
Back Up. This script is the reproducible SQL build record; the .BAK file is
the actual database snapshot.
*/

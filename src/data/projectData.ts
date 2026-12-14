export interface SciencePayload {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  accent: string;
  mechanism: string;
  problemSolved: string;
  discovery: string;
  impact: string;
  codeLabel?: string;
  codeSnippet?: string;
  metrics?: { label: string; value: string; accent?: string }[];
}

export interface HeroKPI {
  id: string;
  label: string;
  value: string;
  pill: string;
  sub: string;
  accent: string;
  science: SciencePayload;
}

export interface EtlStage {
  step: string;
  title: string;
  badge: string;
  summary: string;
  before: string;
  after: string;
  accent: string;
  science: SciencePayload;
}

export interface SchemaTable {
  id: string;
  name: string;
  kind: "fact" | "dim";
  rows: string;
  pk: string;
  relationType: "Active" | "Role-Playing (Active + USERELATIONSHIP)" | "Hub Fact";
  columns: string[];
  accent: string;
  x: number;
  y: number;
  science: SciencePayload;
}

export interface DaxMeasure {
  id: string;
  name: string;
  category: "Volume & Punctuality" | "Role-Playing" | "Delay Severity" | "Commercial & Forensics";
  value: string;
  formula: string;
  note: string;
  accent: string;
  science: SciencePayload;
}

export interface DashboardPageItem {
  id: string;
  num: string;
  title: string;
  tagline: string;
  accent: string;
  webPageKey: string;
  kpis: { label: string; value: string; pill: string; accent: string }[];
  visuals: { title: string; type: string; highlight: string }[];
  discovery: string;
  science: SciencePayload;
}

export interface ForensicCase {
  id: string;
  kicker: string;
  headline: string;
  stat: string;
  statSub: string;
  summary: string;
  action: string;
  accent: string;
  span: string;
  science: SciencePayload;
}

export const PROJECT_META = {
  name: "RailPulse UK",
  version: "v5.1",
  fullTitle: "UK Train Rides — National Rail Executive Intelligence",
  program: "DEPI Data Analytics Track · Team 4",
  instructor: "Eng. Mohamed Ahmed Saad",
  repoUrl: "https://github.com/Depi-Data-Analysis-Team4/UK-Train-Rides",
  datasetSpan: "Jan – Apr · 31,653 Journeys · 31 UK Hubs · 64 Corridors",
};

export const CHAPTERS = [
  { id: "hero", num: "01", label: "Overview" },
  { id: "etl", num: "02", label: "Raw Data & ETL" },
  { id: "schema", num: "03", label: "SQL Star Schema" },
  { id: "dax", num: "04", label: "17 DAX Measures" },
  { id: "pages", num: "05", label: "6-Page Suite" },
  { id: "forensics", num: "06", label: "Forensic Findings" },
  { id: "live-dashboard", num: "07", label: "Live Dashboard" },
];

export const HERO_KPIS: HeroKPI[] = [
  {
    id: "kpi-tickets",
    label: "TOTAL TICKETS",
    value: "31,653",
    pill: "94.1% Done",
    sub: "29,773 Completed · 31 Hubs · 64 Corridors",
    accent: "#38BDF8",
    science: {
      id: "kpi-tickets",
      badge: "EXECUTIVE KPI 01",
      title: "Total Tickets & Network Completion (31,653)",
      subtitle: "Single-ticket grain across 4 months of UK National Rail operations",
      accent: "#38BDF8",
      mechanism: "COUNTROWS(Fact_Transactions) counts every validated rail ticket transaction; Completed Tickets filters StatusKey to On-Time + Delayed (29,773 = 94.1%).",
      problemSolved: "Eliminates double-counting across role-playing stations and guarantees zero dropped rows even when ActualArrivalTimeKey is NULL on cancelled trains.",
      discovery: "Demand stays remarkably steady month-to-month (7.5K–8.1K/month) and across weekends (4,407–4,580/day), led by Birmingham New Street (7,742 arrivals).",
      impact: "Establishes the reconciled denominator for every downstream commercial, corridor, and Delay Repay metric with 0.00% variance against SQL Server.",
      codeLabel: "DAX · Total & Completed Tickets",
      codeSnippet: `Total Tickets = COUNTROWS(Fact_Transactions)\nCompleted Tickets = CALCULATE([Total Tickets], Dim_JourneyStatus[JourneyStatus] IN {"On Time", "Delayed"})`,
    },
  },
  {
    id: "kpi-ontime",
    label: "ON-TIME RATE",
    value: "92.3%",
    pill: "+9.0% vs 83.3%",
    sub: "27,481 On-Schedule vs National Rail Target",
    accent: "#34D399",
    science: {
      id: "kpi-ontime",
      badge: "EXECUTIVE KPI 02",
      title: "Network On-Time Rate (92.3% vs 83.3% Target)",
      subtitle: "Official National Rail punctuality methodology on completed journeys",
      accent: "#34D399",
      mechanism: "DIVIDE([On-Time Tickets], [Completed Tickets], 0) — divides 27,481 on-time arrivals by 29,773 completed trains (excluding 1,880 cancellations measured separately).",
      problemSolved: "Prevents conflating punctuality with cancellation rate. Headline 92.3% masks severe localized pockets like London Euston (27.1%) and Midday dip (84.8%).",
      discovery: "Beats the 83.3% UK National Rail benchmark by +9.0 percentage points overall, yet Long-Haul 90–150m routes drop sharply to 17.4% delay rate.",
      impact: "Prompts executive leadership to move beyond network averages and deploy hub-level interventions at Euston, Liverpool, and Midday dispatch windows.",
      codeLabel: "DAX · On-Time %",
      codeSnippet: `On-Time % = DIVIDE([On-Time Tickets], [Completed Tickets], 0)`,
    },
  },
  {
    id: "kpi-disruption",
    label: "DISRUPTION",
    value: "13.2%",
    pill: "5.9% Cancel",
    sub: "2,292 Delayed (7.2%) · 1,880 Cancelled (5.9%)",
    accent: "#FB7185",
    science: {
      id: "kpi-disruption",
      badge: "EXECUTIVE KPI 03",
      title: "Total Disruption Rate (13.2% · 4,172 Trips)",
      subtitle: "Combined operational failure rate across delays and cancellations",
      accent: "#FB7185",
      mechanism: "DIVIDE([Delayed Tickets] + [Cancelled Tickets], [Total Tickets], 0) captures every passenger journey impacted by delay or cancellation.",
      problemSolved: "Exposes the true customer pain rate (~1 in 8 journeys) and highlights stations breaching the 2.0% cancellation SLA (Didcot 12.2%, Oxford 10.9%).",
      discovery: "While Weather causes the most delays (927), Signal Failure is #1 for cancellations (519), and Liverpool → Euston suffers an alarming 80.1% disruption rate.",
      impact: "Directly quantifies the 4,172 eligible Delay Repay pool—revealing 3,054 unclaimed disrupted trips (~£106K hidden financial exposure).",
      codeLabel: "DAX · Disruption %",
      codeSnippet: `Disruption % = DIVIDE([Delayed Tickets] + [Cancelled Tickets], [Total Tickets], 0)`,
    },
  },
  {
    id: "kpi-revenue",
    label: "NET REVENUE",
    value: "£703,219",
    pill: "94.8% Net",
    sub: "Gross £741,921 − £38,702 Delay Repay Refunds",
    accent: "#FF7A1A",
    science: {
      id: "kpi-revenue",
      badge: "EXECUTIVE KPI 04",
      title: "Net Revenue & 94.8% Retention (£703,219)",
      subtitle: "Full Gross-to-Net commercial bridge after Delay Repay leakage",
      accent: "#FF7A1A",
      mechanism: "[Recorded Ticket Sales] - [Total Refund Amount] reconciles £741,921 gross sales minus £38,702 across 1,118 approved refund claims.",
      problemSolved: "Replaces vanity gross sales reporting with true retained cash flow and surfaces exactly which channels and root causes erode margin.",
      discovery: "69.0% (£26,713) of refund loss comes from controllable internal causes (Mechanical/Technical £15,046 + HR £11,667), and 62% comes from Station × Debit Card alone.",
      impact: "Gives Finance and Operations a concrete £24K–£26K immediate recovery roadmap without raising ticket fares.",
      codeLabel: "DAX · Net Revenue",
      codeSnippet: `Net Revenue = [Recorded Ticket Sales] - [Total Refund Amount]`,
    },
  },
  {
    id: "kpi-fare",
    label: "AVG TICKET FARE",
    value: "£23.44",
    pill: "31,653 Tkt",
    sub: "Median £11.00 · First Class 20.1% Rev from 9.7% Vol",
    accent: "#A78BFA",
    science: {
      id: "kpi-fare",
      badge: "EXECUTIVE KPI 05",
      title: "Blended Average Ticket Fare (£23.44)",
      subtitle: "Right-skewed fare distribution driven by intercity & First Class yield",
      accent: "#A78BFA",
      mechanism: "DIVIDE([Recorded Ticket Sales], [Total Tickets], 0) computes weighted yield across Standard, First Class, and Railcard tiers.",
      problemSolved: "Reveals why average refund per claim (£34.62) is 48% higher than average ticket fare (£23.44): higher-fare passengers claim Delay Repay at far higher rates.",
      discovery: "First Class generates 20.1% (£149,399) of gross revenue from only 9.7% of volume; Long-Haul 90–150m fares jump to £64.88 vs £4.89 on Short (<45m).",
      impact: "Explains the 92% short-delay refund paradox and guides First Class upgrade campaigns at London Paddington (+£98 gap) and Euston (+£50 gap).",
      codeLabel: "DAX · Average Ticket Price",
      codeSnippet: `Average Ticket Price = DIVIDE([Recorded Ticket Sales], [Total Tickets], 0)`,
    },
  },
];

export const ETL_STAGES: EtlStage[] = [
  {
    step: "01",
    title: "Raw Flat CSV Profiling",
    badge: "31,653 Rows · 18 Cols",
    summary: "Audited raw UK railway transactions for data types, duplicate Transaction IDs, negative prices, and orphaned timestamps.",
    before: "1 flat CSV · text timestamps · mixed NULLs",
    after: "Validated grain: 1 row = 1 ticket (0 dupes)",
    accent: "#38BDF8",
    science: {
      id: "etl-1",
      badge: "ETL STAGE 01",
      title: "Raw CSV Profiling & Grain Validation",
      subtitle: "Establishing zero-duplicate transaction integrity before warehousing",
      accent: "#38BDF8",
      mechanism: "Profiled all 31,653 rows in Python & SQL Server staging tables, verifying TransactionID uniqueness, Price > £0 bounds (£1–£267), and date span (Jan–Apr).",
      problemSolved: "Prevented silent aggregation inflation from duplicate bookings and caught inconsistent string casing across station and payment labels.",
      discovery: "100% of 31,653 rows represent valid revenue-bearing tickets across 31 stations, with 1,880 cancelled journeys carrying NULL actual arrival timestamps.",
      impact: "Created a rock-solid staging layer that reconciles 1:1 between raw CSV, SQL Server, Power BI, and the Web App.",
      codeLabel: "SQL · Grain & Null Audit",
      codeSnippet: `SELECT COUNT(*) AS TotalRows, COUNT(DISTINCT TransactionID) AS UniqueIDs,\n       SUM(CASE WHEN ActualArrivalTime IS NULL THEN 1 ELSE 0 END) AS NullArrivals\nFROM stg_railway_raw; -- 31,653 | 31,653 | 1,880`,
    },
  },
  {
    step: "02",
    title: "Sentinel Key (-1) Null Repair",
    badge: "Dim_Time · 86,401 Rows",
    summary: "Replaced NULL ActualArrivalTime on 1,880 cancelled trains with Sentinel TimeKey = -1 ('Not Applicable') to preserve referential integrity.",
    before: "1,880 NULL FKs breaking INNER JOINs",
    after: "TimeKey = -1 sentinel · 0 dropped rows",
    accent: "#34D399",
    science: {
      id: "etl-2",
      badge: "ETL STAGE 02",
      title: "Sentinel Key (-1) for Cancelled Train Arrivals",
      subtitle: "Zero-loss dimensional modeling for incomplete journeys",
      accent: "#34D399",
      mechanism: "Inserted 1 explicit sentinel row (TimeKey = -1, PartOfDay = 'Not Applicable') into Dim_Time alongside all 86,400 seconds of the day (total 86,401 rows).",
      problemSolved: "In SQL and Power BI, NULL foreign keys either drop 1,880 cancelled journeys in inner joins or create ugly '(Blank)' buckets in charts.",
      discovery: "Preserving all 1,880 cancellations enabled accurate 5.9% Cancellation Rate tracking and uncovered Didcot (12.2%) and Oxford (10.9%) SLA breaches.",
      impact: "100% of 11 Foreign Key constraints pass WITH CHECK in SQL Server with zero orphan records.",
      codeLabel: "SQL · Dim_Time Sentinel Row",
      codeSnippet: `INSERT INTO Dim_Time (TimeKey, TimeValue, Hour, Minute, PartOfDay, IsPeakHour)\nVALUES (-1, NULL, -1, -1, 'Not Applicable', 'No');`,
    },
  },
  {
    step: "03",
    title: "Delay Reason Standardization",
    badge: "17 Raw → 5 Governed Categories",
    summary: "Normalized messy free-text delay reasons ('Weather Conditions', 'weather', 'Staff Shortage' vs 'Staffing') into 5 executive accountability buckets.",
    before: "Fragmented raw strings & typos",
    after: "5 Categories: Mechanical, HR, Weather, Signal, Traffic",
    accent: "#FF7A1A",
    science: {
      id: "etl-3",
      badge: "ETL STAGE 03",
      title: "Delay Reason Taxonomy & Accountability Mapping",
      subtitle: "Separating controllable internal failures from external acts of nature",
      accent: "#FF7A1A",
      mechanism: "Mapped all 17 JourneyStatus × DelayReasonRaw combinations into standardized DelayReasonStandardized and DelayCategory attributes inside Dim_JourneyStatus.",
      problemSolved: "Raw logs split identical causes across inconsistent labels, hiding the true financial weight of internal failures.",
      discovery: "Once grouped, Mechanical/Technical (£15,046) + HR/Staffing (£11,667) revealed that 69.0% (£26,713) of Delay Repay loss is internally controllable!",
      impact: "Shifted the executive conversation from 'Weather caused delays' to 'We can recover £26.7K through maintenance and crew scheduling.'",
      codeLabel: "SQL · Controllable Taxonomy",
      codeSnippet: `CASE\n  WHEN DelayReasonStandardized IN ('Technical Issue','Signal Failure') THEN 'Mechanical / Technical'\n  WHEN DelayReasonStandardized IN ('Staffing','Staff Shortage') THEN 'HR / Staffing'\n  ELSE 'External (Weather / Traffic)'\nEND AS DelayCategory`,
    },
  },
  {
    step: "04",
    title: "HHMMSS Duration & Corridor Engine",
    badge: "64 Corridors · 15m–260m",
    summary: "Decoded integer HHMMSS TimeKeys into exact scheduled journey durations (minutes) and built Origin → Destination corridor pairs.",
    before: "Raw HHMMSS ints (e.g., 110000)",
    after: "4 Duration Brackets + 64 O-D Corridors",
    accent: "#A78BFA",
    science: {
      id: "etl-4",
      badge: "ETL STAGE 04",
      title: "HHMMSS TimeKey Decoding & Corridor Synthesis",
      subtitle: "Unlocking journey length economics without new source columns",
      accent: "#A78BFA",
      mechanism: "Converted integer HHMMSS keys via floor(t/10000)*60 + floor((t%10000)/100) with midnight wrap (+1440m), then paired DepartureStationKey × ArrivalStationKey.",
      problemSolved: "Prevented naive subtraction bugs (e.g., 10:00 − 09:45 in HHMMSS gives 5500 instead of 15 min) and unlocked 64 real Origin–Destination corridors.",
      discovery: "Uncovered the 5.3× Long-Haul Delay Jump: Medium 45–90m routes average 3.3% delay (£16.38), while Long 90–150m jump to 17.4% delay (£64.88)!",
      impact: "Powered the entire rebuilt Page 5 (Corridors & Journey Duration) with 100% data-verified insights.",
      codeLabel: "Vega / SQL · Exact Minute Decoder",
      codeSnippet: `depMin = floor(DepartureTimeKey / 10000) * 60 + floor((DepartureTimeKey % 10000) / 100)\narrMin = floor(ArrivalTimeKey   / 10000) * 60 + floor((ArrivalTimeKey   % 10000) / 100)\nDurationMin = arrMin >= depMin ? arrMin - depMin : (arrMin + 1440) - depMin`,
    },
  },
];

export const SCHEMA_TABLES: SchemaTable[] = [
  {
    id: "fact",
    name: "Fact_Transactions",
    kind: "fact",
    rows: "31,653",
    pk: "TransactionID",
    relationType: "Hub Fact",
    columns: [
      "TransactionID (PK)",
      "DepartureStationKey (FK · Inactive)",
      "ArrivalStationKey (FK · Active)",
      "PurchaseDateKey / JourneyDateKey (FK)",
      "DepartureTimeKey / ArrivalTimeKey / ActualArrivalTimeKey (FK)",
      "TicketKey / PurchaseKey / StatusKey (FK)",
      "Price · DelayMinutes · RefundRequestIndicator",
    ],
    accent: "#38BDF8",
    x: 50,
    y: 50,
    science: {
      id: "tbl-fact",
      badge: "CENTRAL FACT TABLE",
      title: "Fact_Transactions (31,653 Rows · 11 Foreign Keys)",
      subtitle: "Atomic single-ticket grain powering every KPI, corridor, and forensic audit",
      accent: "#38BDF8",
      mechanism: "Stores purely numeric surrogate keys and additive/semi-additive facts (Price, DelayMinutes, RefundRequestIndicator) linking to 6 surrounding dimension tables.",
      problemSolved: "Eliminates text bloat from the fact table, accelerating VertiPaq compression in Power BI and SQL join throughput.",
      discovery: "Supports 4 role-playing time/date keys and 2 role-playing station keys without duplicating a single dimension table.",
      impact: "Achieves sub-second cross-filtering across all 6 analytical pages and 49 SVG visuals.",
      codeLabel: "SQL · Star Schema Row & FK Audit",
      codeSnippet: `SELECT COUNT(*) AS Tickets, SUM(Price) AS GrossSales,\n       SUM(CASE WHEN RefundRequestIndicator = 1 THEN Price ELSE 0 END) AS Refunds\nFROM Fact_Transactions; -- 31,653 | £741,921 | £38,702`,
    },
  },
  {
    id: "dim_station",
    name: "Dim_Station",
    kind: "dim",
    rows: "31",
    pk: "StationKey",
    relationType: "Role-Playing (Active + USERELATIONSHIP)",
    columns: ["StationKey (PK)", "StationName", "Region / Hub Tier"],
    accent: "#34D399",
    x: 16,
    y: 22,
    science: {
      id: "tbl-station",
      badge: "ROLE-PLAYING DIMENSION",
      title: "Dim_Station (31 UK National Rail Hubs)",
      subtitle: "Single station dimension serving both Arrivals (Active) and Departures (USERELATIONSHIP)",
      accent: "#34D399",
      mechanism: "Active 1:* relationship joins StationKey → ArrivalStationKey. Inactive 1:* joins StationKey → DepartureStationKey and activates on-demand via DAX USERELATIONSHIP.",
      problemSolved: "Avoids duplicating Dim_Station into two disconnected slicers, allowing one global Station slicer and side-by-side Outbound vs Inbound butterfly analysis.",
      discovery: "Revealed asymmetric hub behavior: Birmingham is a massive arrival sink (7,742 in vs 2,136 out), while Euston and Paddington are outbound launchers.",
      impact: "Drives Page 2 (Route & Hub Intelligence), Page 5 (64 O-D Corridors), and the 31-Hub Station Deep-Dive.",
      codeLabel: "DAX · Role-Playing Departure Measure",
      codeSnippet: `Outbound Tickets = CALCULATE([Total Tickets],\n  USERELATIONSHIP(Fact_Transactions[DepartureStationKey], Dim_Station[StationKey]))`,
    },
  },
  {
    id: "dim_date",
    name: "Dim_Date",
    kind: "dim",
    rows: "183",
    pk: "DateKey",
    relationType: "Role-Playing (Active + USERELATIONSHIP)",
    columns: ["DateKey (PK)", "FullDate", "MonthName", "DayName", "IsWeekend"],
    accent: "#A78BFA",
    x: 50,
    y: 12,
    science: {
      id: "tbl-date",
      badge: "TEMPORAL DIMENSION",
      title: "Dim_Date (183 Calendar Days)",
      subtitle: "Covers PurchaseDateKey (booking window) and JourneyDateKey (travel date)",
      accent: "#A78BFA",
      mechanism: "Integer YYYYMMDD surrogate keys linking both JourneyDateKey (active) and PurchaseDateKey (inactive) for booking lead-time and monthly velocity analysis.",
      problemSolved: "Enables clean chronological MonthName sorting (January → April) and Weekday vs Weekend behavioral slicing.",
      discovery: "Proved 7-day demand is remarkably balanced (4,351 Fri to 4,692 Wed) with leisure weekend travel matching weekday commuter volume.",
      impact: "Powers Monthly Ridership & Revenue, Weekday vs Weekend Rhythm, and Day-of-Week × Hour Demand Heatmap.",
    },
  },
  {
    id: "dim_time",
    name: "Dim_Time",
    kind: "dim",
    rows: "86,401",
    pk: "TimeKey",
    relationType: "Role-Playing (Active + USERELATIONSHIP)",
    columns: ["TimeKey (PK · incl. -1)", "Hour", "PartOfDay", "IsPeakHour"],
    accent: "#FF7A1A",
    x: 84,
    y: 22,
    science: {
      id: "tbl-time",
      badge: "HIGH-GRANULARITY TIME DIMENSION",
      title: "Dim_Time (86,401 Rows · Second-Level + Sentinel -1)",
      subtitle: "Powers 24-hour commuter waves, peak windows, and Midday reliability forensics",
      accent: "#FF7A1A",
      mechanism: "Contains every second from 00:00:00 to 23:59:59 plus Sentinel Row TimeKey = -1 ('Not Applicable') for cancelled trains with NULL arrival times.",
      problemSolved: "Allows 4 simultaneous time foreign keys (Purchase, Departure, Scheduled Arrival, Actual Arrival) without losing cancelled rows.",
      discovery: "Exposed twin commuter peaks (06:00–08:00 & 17:00–18:00), the 14:00 delay spike (164m), and the Midday reliability dip (84.8% vs >97% Morning/Night).",
      impact: "Directly informs timetable padding and off-peak rolling stock deployment.",
    },
  },
  {
    id: "dim_ticket",
    name: "Dim_Ticket",
    kind: "dim",
    rows: "24",
    pk: "TicketKey",
    relationType: "Active",
    columns: ["TicketKey (PK)", "TicketClass", "TicketType", "Railcard"],
    accent: "#38BDF8",
    x: 16,
    y: 78,
    science: {
      id: "tbl-ticket",
      badge: "COMMERCIAL DIMENSION",
      title: "Dim_Ticket (24 Commercial Product Combinations)",
      subtitle: "TicketClass (2) × TicketType (3) × Railcard (4)",
      accent: "#38BDF8",
      mechanism: "Consolidates Class (Standard/First Class), Type (Advance/Off-Peak/Anytime), and Railcard (None/Adult/Disabled/Senior) into a compact 24-row lookup.",
      problemSolved: "Shrinks Fact_Transactions storage and guarantees consistent fare-tier filtering across all pages.",
      discovery: "First Class generates 20.1% of revenue from 9.7% volume; Non-Railcard riders generate 79.0% of net revenue at £27.4 avg fare.",
      impact: "Powers Page 4 (Commercial Revenue & Pricing) and Page 5 Route × Ticket Mix.",
    },
  },
  {
    id: "dim_purchase",
    name: "Dim_Purchase",
    kind: "dim",
    rows: "6",
    pk: "PurchaseKey",
    relationType: "Active",
    columns: ["PurchaseKey (PK)", "PurchaseType", "PaymentMethod"],
    accent: "#FB7185",
    x: 50,
    y: 88,
    science: {
      id: "tbl-purchase",
      badge: "CHANNEL & PAYMENT DIMENSION",
      title: "Dim_Purchase (6 Channel × Payment Pairs)",
      subtitle: "Online / Station × Credit Card / Contactless / Debit Card",
      accent: "#FB7185",
      mechanism: "Compact 6-row junk dimension pairing booking channel with payment tender type.",
      problemSolved: "Enables instant cross-tabulation of gross sales vs Delay Repay leakage by point-of-sale channel.",
      discovery: "Uncovered the #1 forensic anomaly in the dataset: Station × Debit Card leaks 74.2% (£24,146 of £32,551 sales) vs <3% everywhere else!",
      impact: "Provides an immediate fraud/POS audit target worth 62% of total company refund payouts.",
    },
  },
  {
    id: "dim_status",
    name: "Dim_JourneyStatus",
    kind: "dim",
    rows: "17",
    pk: "StatusKey",
    relationType: "Active",
    columns: ["StatusKey (PK)", "JourneyStatus", "DelayReasonStandardized", "DelayCategory"],
    accent: "#34D399",
    x: 84,
    y: 78,
    science: {
      id: "tbl-status",
      badge: "OPERATIONAL STATUS DIMENSION",
      title: "Dim_JourneyStatus (17 Governed Status & Root-Cause Rows)",
      subtitle: "Maps On-Time, Delayed, and Cancelled journeys to 5 standardized accountability buckets",
      accent: "#34D399",
      mechanism: "Links every transaction to both granular cause (Weather, Signal Failure, Technical Issue, Staffing, Traffic) and executive category (Controllable vs External).",
      problemSolved: "Resolves inconsistent raw delay reason strings so operational and financial teams speak one language.",
      discovery: "Separated volume leader (Weather: 927 delays) from cancellation leader (Signal Failure: 519) and financial drain (Controllable Tech + HR: 69.0% of refunds).",
      impact: "Anchors Page 3 (Operational Delays) and Page 6 (Refund Forensics).",
    },
  },
];

export const SQL_VALIDATION_STEPS = [
  {
    id: "counts",
    label: "Step 1: 7-Table Row Counts",
    sql: `SELECT 'Fact_Transactions' AS TableName, COUNT(*) AS Rows FROM Fact_Transactions UNION ALL\nSELECT 'Dim_Station', COUNT(*) FROM Dim_Station UNION ALL\nSELECT 'Dim_Date', COUNT(*) FROM Dim_Date UNION ALL\nSELECT 'Dim_Time', COUNT(*) FROM Dim_Time UNION ALL\nSELECT 'Dim_Ticket', COUNT(*) FROM Dim_Ticket UNION ALL\nSELECT 'Dim_Purchase', COUNT(*) FROM Dim_Purchase UNION ALL\nSELECT 'Dim_JourneyStatus', COUNT(*) FROM Dim_JourneyStatus;`,
    output: [
      { k: "Fact_Transactions", v: "31,653 rows (0 duplicates)" },
      { k: "Dim_Station / Dim_Date", v: "31 hubs · 183 calendar days" },
      { k: "Dim_Time", v: "86,401 rows (86,400 sec + TimeKey -1)" },
      { k: "Dim_Ticket / Purchase / Status", v: "24 · 6 · 17 rows" },
    ],
  },
  {
    id: "fks",
    label: "Step 2: 11 Foreign Keys & Quality",
    sql: `SELECT COUNT(*) AS OrphanArrivals\nFROM Fact_Transactions f LEFT JOIN Dim_Station s ON f.ArrivalStationKey = s.StationKey\nWHERE s.StationKey IS NULL;\n-- Verified across all 11 FK constraints WITH CHECK = 0 orphans`,
    output: [
      { k: "Active FKs", v: "6 primary star joins (0 orphans)" },
      { k: "Role-Playing FKs", v: "5 inactive joins activated via USERELATIONSHIP" },
      { k: "Cancelled NULL Repairs", v: "1,880 mapped cleanly to TimeKey = -1" },
      { k: "Price & Delay Bounds", v: "Price £1–£267 · Delay >= 0 min" },
    ],
  },
  {
    id: "reconcile",
    label: "Step 3: Executive KPI Reconciliation",
    sql: `SELECT COUNT(*) AS TotalTickets,\n       CAST(SUM(IsOnTime)*100.0 / NULLIF(SUM(IsOnTime + IsDelayed),0) AS DECIMAL(5,1)) AS OnTimePct,\n       SUM(Price) AS GrossSales,\n       SUM(CASE WHEN RefundRequestIndicator=1 THEN Price ELSE 0 END) AS RefundLoss\nFROM Fact_Transactions;`,
    output: [
      { k: "Total Tickets", v: "31,653 (SQL = Power BI = Web App)" },
      { k: "On-Time %", v: "92.3% (27,481 / 29,773 completed)" },
      { k: "Gross − Refunds = Net", v: "£741,921 − £38,702 = £703,219" },
      { k: "Reconciliation Variance", v: "0.00% across all 17 DAX measures" },
    ],
  },
];

export const DAX_MEASURES: DaxMeasure[] = [
  {
    id: "dax-1",
    name: "Total Tickets",
    category: "Volume & Punctuality",
    value: "31,653",
    formula: "COUNTROWS(Fact_Transactions)",
    note: "Base transaction grain across all 31 UK hubs.",
    accent: "#38BDF8",
    science: {
      id: "dax-1", badge: "DAX · VOLUME", title: "Total Tickets (31,653)", subtitle: "Base additive volume measure", accent: "#38BDF8",
      mechanism: "Evaluates COUNTROWS(Fact_Transactions) under active filter context.",
      problemSolved: "Faster and cleaner than COUNT on a nullable column.",
      discovery: "31,653 tickets sold across 64 direct corridors.",
      impact: "Serves as base denominator for Disruption %, Cancellation %, and Avg Fare.",
    },
  },
  {
    id: "dax-2",
    name: "Completed Tickets",
    category: "Volume & Punctuality",
    value: "29,773",
    formula: 'CALCULATE([Total Tickets], Dim_JourneyStatus[JourneyStatus] IN {"On Time", "Delayed"})',
    note: "94.1% of all tickets completed their journey.",
    accent: "#38BDF8",
    science: {
      id: "dax-2", badge: "DAX · PUNCTUALITY BASE", title: "Completed Tickets (29,773)", subtitle: "National Rail punctuality denominator", accent: "#38BDF8",
      mechanism: "Excludes the 1,880 cancelled journeys so punctuality measures operating trains accurately.",
      problemSolved: "Aligns Power BI with official UK National Rail reporting standards.",
      discovery: "94.1% network completion rate.",
      impact: "Guarantees accurate On-Time % (92.3%).",
    },
  },
  {
    id: "dax-3",
    name: "On-Time Tickets",
    category: "Volume & Punctuality",
    value: "27,481",
    formula: 'CALCULATE([Total Tickets], Dim_JourneyStatus[JourneyStatus] = "On Time")',
    note: "Journeys arriving with 0 minutes delay.",
    accent: "#34D399",
    science: {
      id: "dax-3", badge: "DAX · PUNCTUALITY", title: "On-Time Tickets (27,481)", subtitle: "Zero-delay arrivals", accent: "#34D399",
      mechanism: "Filters Dim_JourneyStatus to 'On Time'.",
      problemSolved: "Explicitly separates zero-delay runs from late arrivals.",
      discovery: "86.8% of total tickets / 92.3% of completed journeys.",
      impact: "Tracks adherence to the 83.3% National Rail target.",
    },
  },
  {
    id: "dax-4",
    name: "On-Time %",
    category: "Volume & Punctuality",
    value: "92.3%",
    formula: "DIVIDE([On-Time Tickets], [Completed Tickets], 0)",
    note: "+9.0 pts above the 83.3% National Rail benchmark.",
    accent: "#34D399",
    science: {
      id: "dax-4", badge: "DAX · FLAGSHIP KPI", title: "On-Time % (92.3%)", subtitle: "Primary operational SLA", accent: "#34D399",
      mechanism: "Safe DIVIDE preventing division-by-zero when slicers yield empty sets.",
      problemSolved: "Standardizes punctuality across gauges, hub scorecards, and Midday dip charts.",
      discovery: "London Euston collapses to 27.1%; Midday drops to 84.8%.",
      impact: "Drives immediate operational prioritization.",
    },
  },
  {
    id: "dax-5",
    name: "Disruption %",
    category: "Volume & Punctuality",
    value: "13.2%",
    formula: "DIVIDE([Delayed Tickets] + [Cancelled Tickets], [Total Tickets], 0)",
    note: "4,172 disrupted journeys (1 in 8 passengers).",
    accent: "#FB7185",
    science: {
      id: "dax-5", badge: "DAX · RISK", title: "Disruption % (13.2%)", subtitle: "Combined delay + cancellation exposure", accent: "#FB7185",
      mechanism: "Combines 2,292 delays and 1,880 cancellations over 31,653 total tickets.",
      problemSolved: "Captures full passenger disruption experience in one number.",
      discovery: "Liverpool → Euston reaches 80.1% disruption.",
      impact: "Defines the eligible Delay Repay claim universe.",
    },
  },
  {
    id: "dax-6",
    name: "Cancellation %",
    category: "Volume & Punctuality",
    value: "5.9%",
    formula: "DIVIDE([Cancelled Tickets], [Total Tickets], 0)",
    note: "Nearly 3× the 2.0% operational risk limit.",
    accent: "#FB7185",
    science: {
      id: "dax-6", badge: "DAX · SLA BREACH", title: "Cancellation % (5.9%)", subtitle: "Monitored against 2.0% threshold", accent: "#FB7185",
      mechanism: "Divides 1,880 cancelled journeys by total tickets.",
      problemSolved: "Highlights stations breaching the 2% SLA ceiling.",
      discovery: "Didcot (12.2%) and Oxford (10.9%) lead network cancellation risk.",
      impact: "Directs signal & dispatch maintenance.",
    },
  },
  {
    id: "dax-7",
    name: "Outbound Tickets (Departure)",
    category: "Role-Playing",
    value: "31,653",
    formula: "CALCULATE([Total Tickets], USERELATIONSHIP(Fact_Transactions[DepartureStationKey], Dim_Station[StationKey]))",
    note: "Activates inactive DepartureStationKey on-demand.",
    accent: "#A78BFA",
    science: {
      id: "dax-7", badge: "DAX · ROLE-PLAYING", title: "Outbound Tickets via USERELATIONSHIP", subtitle: "Zero-duplication station role-playing", accent: "#A78BFA",
      mechanism: "Temporarily switches Dim_Station filter from ArrivalStationKey to DepartureStationKey.",
      problemSolved: "Eliminates needing two separate Station dimension tables.",
      discovery: "Manchester Piccadilly leads departures (5,650) vs Birmingham leading arrivals (7,742).",
      impact: "Powers Page 2 Outbound vs Inbound Butterfly Flow.",
    },
  },
  {
    id: "dax-8",
    name: "Departure On-Time %",
    category: "Role-Playing",
    value: "92.3%",
    formula: "CALCULATE([On-Time %], USERELATIONSHIP(Fact_Transactions[DepartureStationKey], Dim_Station[StationKey]))",
    note: "Punctuality attributed to origin station.",
    accent: "#A78BFA",
    science: {
      id: "dax-8", badge: "DAX · ROLE-PLAYING", title: "Departure On-Time %", subtitle: "Origin-hub dispatch reliability", accent: "#A78BFA",
      mechanism: "Wraps [On-Time %] in USERELATIONSHIP on DepartureStationKey.",
      problemSolved: "Distinguishes origin dispatch failures from destination congestion.",
      discovery: "London St Pancras hits 100% departure punctuality vs Euston at 27%.",
      impact: "Pinpoints dispatch-side accountability.",
    },
  },
  {
    id: "dax-9",
    name: "Delayed Tickets",
    category: "Delay Severity",
    value: "2,292",
    formula: 'CALCULATE([Total Tickets], Dim_JourneyStatus[JourneyStatus] = "Delayed")',
    note: "7.2% of total journeys arrived late.",
    accent: "#FF7A1A",
    science: {
      id: "dax-9", badge: "DAX · DELAYS", title: "Delayed Tickets (2,292)", subtitle: "Late-arriving completed journeys", accent: "#FF7A1A",
      mechanism: "Filters JourneyStatus = 'Delayed'.",
      problemSolved: "Isolates delay volume from cancellations.",
      discovery: "Weather leads delay count (927 trips).",
      impact: "Forms denominator for Avg Delay (Delayed Only).",
    },
  },
  {
    id: "dax-10",
    name: "Total Delay Minutes",
    category: "Delay Severity",
    value: "96,753",
    formula: "SUM(Fact_Transactions[DelayMinutes])",
    note: "Equals 1,613 cumulative passenger hours lost.",
    accent: "#FF7A1A",
    science: {
      id: "dax-10", badge: "DAX · SEVERITY", title: "Total Delay Minutes (96,753 m)", subtitle: "Cumulative time cost across UK rail", accent: "#FF7A1A",
      mechanism: "Direct SUM of integer DelayMinutes.",
      problemSolved: "Quantifies total passenger-time impact beyond simple trip counts.",
      discovery: "1,613 passenger-hours lost in just 4 months.",
      impact: "Featured as Page 3 Hero KPI #2.",
    },
  },
  {
    id: "dax-11",
    name: "Avg Delay (Delayed Only)",
    category: "Delay Severity",
    value: "42.2 min",
    formula: "DIVIDE([Total Delay Minutes], [Delayed Tickets], 0)",
    note: "Excludes 0-minute on-time trips so average isn't diluted.",
    accent: "#FF7A1A",
    science: {
      id: "dax-11", badge: "DAX · TRUE SEVERITY", title: "Avg Delay — Delayed Only (42.2 min)", subtitle: "Unbiased late-train severity metric", accent: "#FF7A1A",
      mechanism: "Divides 96,753 delay minutes by 2,292 delayed trips (not 31,653!).",
      problemSolved: "Prevents 27,481 zero-delay rows from artificially dragging avg delay down to ~3 min.",
      discovery: "58.3% (1,337 trips) exceed 30 min; 14:00 afternoon spike hits 164 min.",
      impact: "Powers Page 3 Stopwatches & 24h Delay Pulse Skyline.",
    },
  },
  {
    id: "dax-12",
    name: "Cancelled Tickets",
    category: "Delay Severity",
    value: "1,880",
    formula: 'CALCULATE([Total Tickets], Dim_JourneyStatus[JourneyStatus] = "Cancelled")',
    note: "Signal Failure is #1 cause (519 cancellations).",
    accent: "#FB7185",
    science: {
      id: "dax-12", badge: "DAX · CANCELLATIONS", title: "Cancelled Tickets (1,880)", subtitle: "Aborted journeys preserved via TimeKey -1", accent: "#FB7185",
      mechanism: "Filters JourneyStatus = 'Cancelled'.",
      problemSolved: "Preserved 100% accurately thanks to Dim_Time Sentinel Key (-1).",
      discovery: "Signal Failure (519) surpasses Weather (443) as #1 cancellation driver.",
      impact: "Drives Page 6 Delayed vs Cancelled Tornado Split.",
    },
  },
  {
    id: "dax-13",
    name: "Recorded Ticket Sales",
    category: "Commercial & Forensics",
    value: "£741,921",
    formula: "SUM(Fact_Transactions[Price])",
    note: "Gross revenue before Delay Repay refunds.",
    accent: "#38BDF8",
    science: {
      id: "dax-13", badge: "DAX · GROSS REVENUE", title: "Recorded Ticket Sales (£741,921)", subtitle: "Top-line commercial volume", accent: "#38BDF8",
      mechanism: "SUM of Price across all 31,653 tickets.",
      problemSolved: "Establishes clean top-line baseline for the Gross-to-Net Waterfall.",
      discovery: "Top 6 arrival hubs capture 84% of all gross revenue (80/20 Pareto).",
      impact: "Anchors Page 4 Commercial Revenue & Pricing.",
    },
  },
  {
    id: "dax-14",
    name: "Total Refund Amount",
    category: "Commercial & Forensics",
    value: "£38,702",
    formula: "CALCULATE(SUM(Fact_Transactions[Price]), Fact_Transactions[RefundRequestIndicator] = 1)",
    note: "5.2% revenue leakage across 1,118 claims.",
    accent: "#FB7185",
    science: {
      id: "dax-14", badge: "DAX · REFUND LEAKAGE", title: "Total Refund Amount (£38,702)", subtitle: "Direct financial cost of disruptions", accent: "#FB7185",
      mechanism: "Sums ticket Price wherever RefundRequestIndicator = 1.",
      problemSolved: "Quantifies exact cash outflow of Delay Repay.",
      discovery: "£24,146 (62%) leaks through Station × Debit Card alone; £26,713 (69%) is controllable.",
      impact: "Primary financial KPI of Page 6 Refund Forensics.",
    },
  },
  {
    id: "dax-15",
    name: "Net Revenue",
    category: "Commercial & Forensics",
    value: "£703,219",
    formula: "[Recorded Ticket Sales] - [Total Refund Amount]",
    note: "94.8% net revenue retention.",
    accent: "#34D399",
    science: {
      id: "dax-15", badge: "DAX · BOTTOM LINE", title: "Net Revenue (£703,219)", subtitle: "True retained revenue", accent: "#34D399",
      mechanism: "Subtracts Delay Repay payouts from gross ticket sales.",
      problemSolved: "Delivers CFO-ready bottom-line reconciliation.",
      discovery: "Non-Railcard riders contribute 79.0% of net revenue.",
      impact: "Featured in Page 1 and Page 4 KPI ribbons.",
    },
  },
  {
    id: "dax-16",
    name: "Average Ticket Price",
    category: "Commercial & Forensics",
    value: "£23.44",
    formula: "DIVIDE([Recorded Ticket Sales], [Total Tickets], 0)",
    note: "Weighted blended yield per journey.",
    accent: "#A78BFA",
    science: {
      id: "dax-16", badge: "DAX · YIELD", title: "Average Ticket Price (£23.44)", subtitle: "Blended fare per passenger", accent: "#A78BFA",
      mechanism: "DIVIDE(Gross Sales, Total Tickets).",
      problemSolved: "Reveals fare disparity across classes, corridors, and delay brackets.",
      discovery: "Long-Haul 90–150m jumps to £64.88; Manchester → Paddington hits £114.1.",
      impact: "Explains the 92% short-delay refund paradox.",
    },
  },
  {
    id: "dax-17",
    name: "Refund Request Rate",
    category: "Commercial & Forensics",
    value: "26.8%",
    formula: "DIVIDE([Refund Requests], [Delayed Tickets] + [Cancelled Tickets], 0)",
    note: "1,118 claims ÷ 4,172 disrupted trips (avg £34.62/claim).",
    accent: "#FB7185",
    science: {
      id: "dax-17", badge: "DAX · CONVERSION", title: "Refund Request Rate (26.8%)", subtitle: "Claim conversion & hidden exposure gauge", accent: "#FB7185",
      mechanism: "Divides 1,118 submitted claims by 4,172 disrupted journeys.",
      problemSolved: "Exposes both current payout conversion and unclaimed latent liability.",
      discovery: "73.2% (3,054 disrupted riders) did not claim—representing ~£106K hidden exposure.",
      impact: "Powers Page 6 Refund Conversion Gauge.",
    },
  },
];

export const DASHBOARD_PAGES: DashboardPageItem[] = [
  {
    id: "page-1",
    num: "PAGE 01",
    title: "Executive Overview",
    tagline: "C-suite pulse: 31,653 demand, 92.3% punctuality & £703K net revenue.",
    accent: "#38BDF8",
    webPageKey: "executive",
    kpis: [
      { label: "TOTAL TICKETS", value: "31,653", pill: "94.1% Done", accent: "#38BDF8" },
      { label: "ON-TIME RATE", value: "92.3%", pill: "+9.0% vs 83.3%", accent: "#34D399" },
      { label: "DISRUPTION", value: "13.2%", pill: "5.9% Cancel", accent: "#FB7185" },
      { label: "NET REVENUE", value: "£703,219", pill: "94.8% Net", accent: "#FF7A1A" },
    ],
    visuals: [
      { title: "Top Stations Ridership", type: "3D Bullet Trains", highlight: "Birmingham #1 (7,742)" },
      { title: "Ticket Type Share", type: "Locomotive Wheel", highlight: "Advance 55.5%" },
      { title: "Punctuality Gauge", type: "Speedometer SVG", highlight: "92.3% vs 83.3%" },
      { title: "Monthly Velocity", type: "Combo Wave", highlight: "Mar Peak (~8.1K)" },
      { title: "Journey Outcome", type: "Rail Signal Bar", highlight: "86.8% / 7.2% / 5.9%" },
      { title: "24h Commuter Wave", type: "Area Profile", highlight: "07:00 & 17:00 Peaks" },
    ],
    discovery: "Headline punctuality beats the National Rail target by +9.0 pts, setting up the forensic contrast in Pages 2–6.",
    science: {
      id: "pg-1", badge: "PAGE 01 ARCHITECTURE", title: "Executive Overview — Boardroom Entry View", subtitle: "5 Global KPIs + 6 Vector-SVG Deneb Visuals", accent: "#38BDF8",
      mechanism: "Pairs the 5 Global Executive KPI ribbon with 6 signature rail-themed SVG visuals synced to all 5 global slicers.",
      problemSolved: "Gives leadership an instant 10-second health check before drilling into hubs, causes, corridors, and refund forensics.",
      discovery: "Advance tickets drive 55.5% of demand, and twin commuter waves (06:00–08:00 & 17:00–18:00) define daily load.",
      impact: "Establishes top-level KPI alignment with 0.00% variance against SQL Server.",
    },
  },
  {
    id: "page-2",
    num: "PAGE 02",
    title: "Route & Hub Intelligence",
    tagline: "Role-playing departure vs arrival flows across 31 UK rail hubs.",
    accent: "#34D399",
    webPageKey: "routes",
    kpis: [
      { label: "ACTIVE RAIL HUBS", value: "31", pill: "UK National Rail", accent: "#38BDF8" },
      { label: "BUSIEST ARRIVAL", value: "7,742", pill: "Birmingham", accent: "#34D399" },
      { label: "TOP REVENUE HUB", value: "£185,403", pill: "York", accent: "#FF7A1A" },
      { label: "LOWEST ON-TIME", value: "27.1%", pill: "Ldn Euston", accent: "#FB7185" },
    ],
    visuals: [
      { title: "Outbound vs Inbound", type: "Butterfly SVG", highlight: "USERELATIONSHIP Flow" },
      { title: "Departure & On-Time", type: "Lollipop Track", highlight: "St Pancras 100% vs Euston 27%" },
      { title: "Fare vs Delay Matrix", type: "Bubble + 30m Line", highlight: "Euston High-Fare Risk" },
      { title: "First vs Std Gap", type: "Dumbbell Chart", highlight: "Paddington +£98" },
      { title: "Weekday vs Weekend", type: "7-Day Rhythm", highlight: "Balanced 4.3K–4.7K/day" },
      { title: "Hub Scorecard Board", type: "Glass Board", highlight: "Top 6 Hub Audit" },
    ],
    discovery: "London Euston collapses to 27.1% arrival punctuality despite £151K sales, while St Pancras achieves 100%.",
    science: {
      id: "pg-2", badge: "PAGE 02 ARCHITECTURE", title: "Route & Hub Intelligence — Custom Numeric KPIs", subtitle: "4 Pure-Numeric Hub KPIs + USERELATIONSHIP Flows", accent: "#34D399",
      mechanism: "Uses pure aggregate argmax/argmin in Vega SVG to dynamically surface top volume, top revenue, and worst punctuality hubs under any slicer.",
      problemSolved: "Replaces repeated executive KPIs with hub-specific numbers and exposes asymmetric origin vs destination pressure.",
      discovery: "London Paddington holds the widest First Class upgrade premium (+£98), making it the #1 upsell target.",
      impact: "Directs hub managers to exact station-level operational and pricing levers.",
    },
  },
  {
    id: "page-3",
    num: "PAGE 03",
    title: "Operational Delays & Causes",
    tagline: "Delay severity stopwatches, 14:00 spike & 69% controllable refund loss.",
    accent: "#FB7185",
    webPageKey: "delays",
    kpis: [
      { label: "AVG DELAY", value: "42.2 min", pill: "2,292 Delayed", accent: "#FF7A1A" },
      { label: "TOTAL DELAY MIN", value: "96,753", pill: "1,613 Hours", accent: "#38BDF8" },
      { label: "SEVERE (>30M)", value: "58.3%", pill: "1,337 Trips", accent: "#FB7185" },
      { label: "CANCELLATION", value: "5.9%", pill: "1,880 Cancel", accent: "#A78BFA" },
    ],
    visuals: [
      { title: "Station Delay Dials", type: "60m Stopwatches", highlight: "Critical >30m Halos" },
      { title: "Root Causes", type: "Cause Bars", highlight: "Weather #1 Vol (927)" },
      { title: "24h Delay Skyline", type: "Pulse Bars", highlight: "14:00 Spike = 164m" },
      { title: "Duration Brackets", type: "Severity Split", highlight: "58.3% Over 30m" },
      { title: "Cancel vs 2% Limit", type: "Threshold Bars", highlight: "Didcot 12.2% · Oxford 10.9%" },
      { title: "Delay Repay Loss", type: "Loss Bars", highlight: "69.0% Internal (£26.7K)" },
    ],
    discovery: "Weather tops delay volume (927), yet controllable Mechanical (£15,046) + HR (£11,667) drive 69.0% of refund payouts!",
    science: {
      id: "pg-3", badge: "PAGE 03 ARCHITECTURE", title: "Operational Delays & Causes — Root-Cause Forensics", subtitle: "Separating volume noise from financial severity", accent: "#FB7185",
      mechanism: "Pairs 60-minute SVG stopwatches and a 24-hour delay skyline against a 2% cancellation SLA line and categorized refund losses.",
      problemSolved: "Stops teams from blaming Weather when 69% of cash loss stems from controllable internal tech and staffing failures.",
      discovery: "14:00 (2 PM) records the worst average delay spike (164 min) due to cascading morning knock-on delays.",
      impact: "Provides Operations with a £26.7K controllable savings target.",
    },
  },
  {
    id: "page-4",
    num: "PAGE 04",
    title: "Commercial Revenue & Pricing",
    tagline: "Gross-to-Net £703K bridge, First Class 20.1% yield & 80/20 Pareto.",
    accent: "#FF7A1A",
    webPageKey: "revenue",
    kpis: [
      { label: "GROSS SALES", value: "£741,921", pill: "31,653 Tkt", accent: "#38BDF8" },
      { label: "NET REVENUE", value: "£703,219", pill: "94.8% Retained", accent: "#34D399" },
      { label: "FIRST CLASS YIELD", value: "20.1%", pill: "From 9.7% Vol", accent: "#A78BFA" },
      { label: "AVG TICKET FARE", value: "£23.44", pill: "Blended Yield", accent: "#FF7A1A" },
    ],
    visuals: [
      { title: "Rail Ticket Passes", type: "Boarding Passes", highlight: "Advance / Off-Peak / Anytime" },
      { title: "Gross-to-Net Bridge", type: "Waterfall SVG", highlight: "£742K − £38.7K = £703K" },
      { title: "Online vs Station", type: "Channel Bars", highlight: "£382.8K vs £359.2K" },
      { title: "Channel Share", type: "Mix Donut", highlight: "Credit Card Dominates" },
      { title: "Railcard Revenue", type: "Segment Bars", highlight: "Non-Railcard = 79% Net" },
      { title: "Station 80/20 Pareto", type: "Combo Curve", highlight: "Top 6 Hubs = 84% Rev" },
    ],
    discovery: "First Class earns 20.1% of revenue from 9.7% of volume, and just 6 hubs generate 84% of gross ticket sales.",
    science: {
      id: "pg-4", badge: "PAGE 04 ARCHITECTURE", title: "Commercial Revenue & Pricing — Yield Assurance", subtitle: "Complete CFO reconciliation & Pareto concentration", accent: "#FF7A1A",
      mechanism: "Bridges Standard + First Class gross sales minus Delay Repay into Net Revenue, paired with an 80/20 cumulative Pareto curve.",
      problemSolved: "Links commercial pricing power directly to hub concentration and refund erosion.",
      discovery: "Protecting operational reliability at just 6 arrival hubs safeguards 84% of National Rail ticket revenue.",
      impact: "Focuses commercial pricing and SLA protection where revenue density is highest.",
    },
  },
  {
    id: "page-5",
    num: "PAGE 05 · NEW",
    title: "Corridors & Journey Duration",
    tagline: "64 true O-D corridors, 5.3× Long-Haul delay jump & Liverpool → Euston 80.1%.",
    accent: "#A78BFA",
    webPageKey: "corridors",
    kpis: [
      { label: "UNIQUE CORRIDORS", value: "64", pill: "Origin → Dest", accent: "#38BDF8" },
      { label: "AVG LENGTH", value: "71.2 min", pill: "15m – 260m", accent: "#34D399" },
      { label: "LONG-HAUL DELAY", value: "17.4%", pill: "5.3× vs Medium", accent: "#FF7A1A" },
      { label: "HIGHEST RISK", value: "80.1%", pill: "Liverpool → Euston", accent: "#FB7185" },
    ],
    visuals: [
      { title: "Top O-D Corridors", type: "Flow Bars", highlight: "Man→Liv 4,628 · Eus→Bir 4,209" },
      { title: "Duration vs Fare & Delay", type: "Dual-Axis Combo", highlight: "£64.88 & 17.4% on Long" },
      { title: "Corridor Risk Quadrant", type: "Risk Scorecard", highlight: "Liv→Eus 80.1% · £103" },
      { title: "Duration Distribution", type: "4-Bracket Hist", highlight: "Medium 47.2% (14,939)" },
      { title: "Longest vs Highest-Fare", type: "Lollipop Rank", highlight: "Edinburgh 260m vs Man→Pad £114" },
      { title: "Route × Ticket Mix", type: "6×3 Heatmap", highlight: "Advance 55–60% Steady" },
    ],
    discovery: "Long journeys (90–150m) jump to £64.88 avg fare and 17.4% delay (5.3× Medium's 3.3%), peaking at 22.2% on Express!",
    science: {
      id: "pg-5", badge: "PAGE 05 · REBUILT FROM SCRATCH", title: "Corridors & Journey Duration — Zero-Duplication Rebuild", subtitle: "6 brand-new SVG visuals decoded from HHMMSS TimeKeys", accent: "#A78BFA",
      mechanism: "Synthesizes exact Origin → Destination pairs and decodes HHMMSS departure/arrival integers into scheduled minutes live inside Vega.",
      problemSolved: "Replaced old repetitive bar charts with true route-pair economics and journey-length delay curves.",
      discovery: "Liverpool → London Euston puts £113K of high-fare sales (£103.3 avg) under an 80.1% disruption rate.",
      impact: "Identifies the single highest-ROI corridor for immediate timetable and rolling-stock intervention.",
    },
  },
  {
    id: "page-6",
    num: "PAGE 06 · NEW",
    title: "Refund Forensics & Network Rhythm",
    tagline: "Exposing the 74.2% Station×Debit leak, 92% short-delay paradox & Midday dip.",
    accent: "#FB7185",
    webPageKey: "refunds",
    kpis: [
      { label: "REFUND LOSS", value: "£38,702", pill: "1,118 Claims", accent: "#FB7185" },
      { label: "AVG / CLAIM", value: "£34.62", pill: "26.8% Rate", accent: "#38BDF8" },
      { label: "CONTROLLABLE", value: "69.0%", pill: "£26,713 Tech+HR", accent: "#FF7A1A" },
      { label: "STATION DEBIT", value: "74.2%", pill: "£24,146 Refunded", accent: "#A78BFA" },
    ],
    visuals: [
      { title: "Channel × Payment Leak", type: "2×3 Anomaly Grid", highlight: "Station×Debit = 74.2%!" },
      { title: "Delay vs Claim Paradox", type: "Dual-Axis Combo", highlight: "1–30m = 92% of Refunds" },
      { title: "Delay vs Cancel Causes", type: "Tornado Split", highlight: "Weather vs Signal Failure" },
      { title: "Day × Hour Demand", type: "7×12 Heatmap", highlight: "06h–08h & 16h–18h" },
      { title: "Midday Reliability Dip", type: "Volume + On-Time", highlight: "Midday Drops to 84.8%" },
      { title: "Claim & Controllable", type: "Gauge + Loss Bar", highlight: "26.8% Claim · 69% Internal" },
    ],
    discovery: "Station × Debit Card leaks 74.2% (£24,146) vs <3% everywhere else, and 1–30m delays drive 92% of delay refunds due to £49–£64 fares!",
    science: {
      id: "pg-6", badge: "PAGE 06 · FORENSIC FINALE", title: "Refund Forensics & Network Rhythm", subtitle: "The highest-impact financial & behavioral discoveries in RailPulse UK", accent: "#FB7185",
      mechanism: "Cross-tabulates channel × payment refund ratios, delay-bracket claim curves, tornado root-cause splits, and 2-hour weekly demand windows.",
      problemSolved: "Answers WHY refunds happen, WHO claims them, and WHERE cash is silently leaking out of the business.",
      discovery: "Short 1–30m delays hit £49–£64 intercity tickets (46% claim rate), whereas >60m delays hit £4–£10 local tickets (0% claim rate).",
      impact: "Hands leadership a forensic audit trail that can recover >£24K in 4 months.",
    },
  },
];

export const FORENSIC_CASES: ForensicCase[] = [
  {
    id: "forensic-1",
    kicker: "FORENSIC ANOMALY #01 · FINANCIAL LEAKAGE",
    headline: "Station × Debit Card Leaks 74.2% of Gross Sales",
    stat: "74.2%",
    statSub: "£24,146 refunded out of £32,551 sales (485 claims)",
    summary: "Every other Channel × Payment combination sits cleanly between 1.7% and 2.9%. One single cell—Station Debit Card—accounts for 62% of all Delay Repay payouts across the entire UK network.",
    action: "Immediate POS reconciliation & refund workflow audit at station ticket counters.",
    accent: "#FB7185",
    span: "lg:col-span-7",
    science: {
      id: "for-1", badge: "FORENSIC CASE 01", title: "The 74.2% Station × Debit Card Anomaly", subtitle: "62% of company-wide refund loss concentrated in 1 of 6 payment cells", accent: "#FB7185",
      mechanism: "Computed Refund % = SUM(Refund Amount) / SUM(Recorded Ticket Sales) across all 6 PurchaseType × PaymentMethod combinations.",
      problemSolved: "Standard channel summaries (Online £382.8K vs Station £359.2K) looked balanced and completely hid this localized leak.",
      discovery: "Online Credit (2.2%), Online Contactless (2.0%), Online Debit (2.9%), Station Credit (1.7%), Station Contactless (2.6%) vs Station Debit (74.2%!).",
      impact: "Auditing this single POS workflow addresses £24,146 of the £38,702 total refund bill.",
      metrics: [
        { label: "Station Debit Sales", value: "£32,551" },
        { label: "Refunded Amount", value: "£24,146", accent: "#FB7185" },
        { label: "Claims / Tickets", value: "485 / 1,039" },
      ],
    },
  },
  {
    id: "forensic-2",
    kicker: "FORENSIC ANOMALY #02 · BEHAVIORAL PARADOX",
    headline: "Why 1–30 Min Delays Drive 92% of Delay Refunds",
    stat: "92%",
    statSub: "£24,074 payout on 1–30m delays vs £0 on >60m delays",
    summary: "Intuition says longer delays cause bigger payouts—the data proves the opposite. Short 1–30m delays occurred on expensive £49–£64 intercity tickets (46% claim rate), while >60m delays hit £4–£10 short trips (0% claims).",
    action: "Protect high-fare intercity departure slots against even minor 15–30m timetable slips.",
    accent: "#FF7A1A",
    span: "lg:col-span-5",
    science: {
      id: "for-2", badge: "FORENSIC CASE 02", title: "The Short-Delay Refund Paradox (92%)", subtitle: "Ticket price elasticity—not delay length—drives Delay Repay claims", accent: "#FF7A1A",
      mechanism: "Bucketed delayed journeys into 1–15m, 16–30m, 31–45m, 46–60m, and >60m and paired refund payout (£) against claim conversion % and avg ticket fare.",
      problemSolved: "Prevents operations from ignoring 'minor' 15–30 minute delays on premium corridors.",
      discovery: "1–30m delayed tickets average £49–£64 (45.8%–46.1% claim rate), whereas 323 trips delayed >60m average £4–£10 (0.0% claim rate).",
      impact: "Re-targets punctuality SLAs toward high-yield intercity departures.",
      metrics: [
        { label: "1–30m Refund Payout", value: "£24,074", accent: "#FF7A1A" },
        { label: "1–30m Avg Fare", value: "£49 – £64" },
        { label: ">60m Avg Fare", value: "£4 – £10 (0%)" },
      ],
    },
  },
  {
    id: "forensic-3",
    kicker: "FORENSIC ANOMALY #03 · CORRIDOR ECONOMICS",
    headline: "5.3× Long-Haul Delay Jump & Liverpool → Euston Crisis",
    stat: "80.1%",
    statSub: "Disruption on Liverpool → Euston (£103.3 avg · £113K at risk)",
    summary: "Medium journeys (45–90m) run smoothly at 3.3% delay (£16.38 fare). Long-Haul journeys (90–150m) jump to £64.88 fare and 17.4% delay (5.3× worse), with Liverpool → Euston disrupting 4 out of 5 trains.",
    action: "Deploy dedicated rolling-stock & dispatch SLA recovery on Liverpool → Euston and 90–150m routes.",
    accent: "#A78BFA",
    span: "lg:col-span-5",
    science: {
      id: "for-3", badge: "FORENSIC CASE 03", title: "Long-Haul Delay Cliff (5.3×) & Corridor #1 Risk", subtitle: "Higher fares systematically receive worse reliability", accent: "#A78BFA",
      mechanism: "Decoded HHMMSS scheduled durations across 64 O-D corridors and plotted Yield (£) vs Disruption %.",
      problemSolved: "Revealed the hidden corridor behind London Euston's 27.1% hub punctuality collapse.",
      discovery: "Short (<45m): 5.9% delay | Medium (45–90m): 3.3% | Long (90–150m): 17.4% | Express (>150m): 22.2%.",
      impact: "Protects £113K in high-yield revenue on a single corridor.",
      metrics: [
        { label: "Medium Delay", value: "3.3% (£16.38)" },
        { label: "Long-Haul Delay", value: "17.4% (£64.88)", accent: "#A78BFA" },
        { label: "Liverpool → Euston", value: "80.1% Disrupted", accent: "#FB7185" },
      ],
    },
  },
  {
    id: "forensic-4",
    kicker: "FORENSIC ANOMALY #04 · CONTROLLABLE LOSS & HIDDEN EXPOSURE",
    headline: "69.0% Controllable Internal Loss + ~£106K Unclaimed Risk",
    stat: "69.0%",
    statSub: "£26,713 from Mechanical/Tech & HR + 3,054 unclaimed disrupted trips",
    summary: "Internal Mechanical/Technical (£15,046) and HR/Staffing (£11,667) cause over two-thirds of refund payouts. Meanwhile, 73.2% of disrupted riders (3,054) never claimed—representing ~£106K in latent financial exposure if automated Delay Repay awareness rises.",
    action: "Fund preventive technical maintenance, crew buffer scheduling, and Midday (84.8%) timetable padding.",
    accent: "#34D399",
    span: "lg:col-span-7",
    science: {
      id: "for-4", badge: "FORENSIC CASE 04", title: "Controllable Internal Loss (69.0%) & Latent Liability (~£106K)", subtitle: "Turning reactive refund payouts into proactive reliability ROI", accent: "#34D399",
      mechanism: "Aggregated refund payouts by DelayCategory and multiplied unclaimed disrupted trips (3,054) by Avg Refund per Claim (£34.62).",
      problemSolved: "Quantifies both realized controllable loss (£26,713) and future balance-sheet exposure (~£106K).",
      discovery: "Midday (08:01–11:59) punctuality drops 13 pts to 84.8% and 14:00 delay spikes to 164 min due to knock-on crew/rolling-stock fatigue.",
      impact: "Builds an airtight business case for preventive maintenance investment.",
      metrics: [
        { label: "Mechanical / Tech", value: "£15,046" },
        { label: "HR / Staffing", value: "£11,667" },
        { label: "Hidden Exposure", value: "~£106,000", accent: "#34D399" },
      ],
    },
  },
];

// ==================== PERSONAL BRANDING & TEAM CREDITS ====================
// Update HESSIN_LINKEDIN_URL with your exact LinkedIn profile URL anytime.
export const HESSIN_LINKEDIN_URL = "https://www.linkedin.com/in/hessin-taha/";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  shortRole: string;
  isLeader?: boolean;
  githubHandle: string;
  githubUrl: string;
  linkedinUrl?: string;
  accent: string;
  contributions: string[];
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "hessin",
    name: "Hessin Taha",
    role: "Team Leader & Lead Analytics Architect",
    shortRole: "Team Leader",
    isLeader: true,
    githubHandle: "@hessin223",
    githubUrl: "https://github.com/hessin223",
    linkedinUrl: HESSIN_LINKEDIN_URL,
    accent: "#38BDF8",
    contributions: [
      "Built all 6 analytical Power BI pages, Landing Page & Station Deep-Dive",
      "Engineered Midnight Liquid Glass UI/Theme & 49 Vector-SVG Deneb Visuals",
      "Architected 1:1 Interactive Web & Mobile Experience + SQL Server Co-Lead",
    ],
  },
  {
    id: "salma",
    name: "Salma Sameh",
    role: "Data Quality & ETL Specialist",
    shortRole: "Data Quality & ETL",
    githubHandle: "@salmasameh-15",
    githubUrl: "https://github.com/salmasameh-15",
    accent: "#34D399",
    contributions: [
      "Data Cleaning & Raw CSV Quality Profiling (31,653 rows)",
      "Delay Reason Standardization & Validation Rules",
    ],
  },
  {
    id: "ganna",
    name: "Ganna Amir",
    role: "Semantic Layer & Documentation Lead",
    shortRole: "DAX & Documentation",
    githubHandle: "@gannaamir195-web",
    githubUrl: "https://github.com/gannaamir195-web",
    accent: "#A78BFA",
    contributions: [
      "17 Governed DAX Measures & Semantic Layer Architecture",
      "Official DEPI Project Documentation & KPI Specifications",
    ],
  },
  {
    id: "yassin",
    name: "Yassin Athula",
    role: "Data Engineering Lead",
    shortRole: "SQL Data Engineering",
    githubHandle: "@ccyberzoid",
    githubUrl: "https://github.com/ccyberzoid",
    accent: "#FF7A1A",
    contributions: [
      "SQL Server Star Schema Engineering (DepiTrainUKTeam4)",
      "7-Table Relational Modeling & Referential Integrity",
    ],
  },
  {
    id: "ziad",
    name: "Ziad Emam",
    role: "Presentation & Analytical Support",
    shortRole: "Presentation Support",
    githubHandle: "@ZiadEmam126",
    githubUrl: "https://github.com/ZiadEmam126",
    accent: "#FB7185",
    contributions: [
      "Presentation Support (Page 6)",
    ],
  },
];

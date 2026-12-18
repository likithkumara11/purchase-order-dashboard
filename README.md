<div align="center">

# 📦 Purchase Order Dashboard

**A live view of open purchase orders by arrival date, with quantity summaries for buyers**

<img src="https://img.shields.io/badge/NetSuite-SuiteScript%202.1-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Suitelet-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/SuiteQL-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Dashboard%20Portlets-0F4C81?style=flat-square"/>

</div>

## Overview

Buyers need to know what is arriving, when, and how much is still open. The Purchase Order Dashboard pulls open purchase order lines into a single filterable screen grouped by expected arrival date, with summary portlets that total quantities for the current filter.

## How It Works

```mermaid
flowchart LR
  F[Date and Vendor Filters] --> Q[SuiteQL Query]
  Q --> G[PO Lines by Arrival Date]
  G --> S1[Filtered Quantity Portlet]
  G --> S2[Category Quantity Portlet]
  G --> X[Drill-down to Purchase Order]
```

## Key Capabilities

| Capability | What it does |
|---|---|
| **Arrival-date view** | Lists open PO lines between any two arrival dates |
| **Quantity portlets** | Totals ordered, received and open quantity for the current filter |
| **Category breakdown** | Splits open quantity by product category |
| **Fast queries** | Uses SuiteQL so large date ranges load quickly |

## Business Impact

- Buyers see incoming supply at a glance instead of running several saved searches
- Earlier warning of late or short deliveries
- Better receiving and labor planning for busy weeks

## Sample Code

[`src/SL_PurchaseOrderDashboardSample.js`](src/SL_PurchaseOrderDashboardSample.js) is a small Suitelet that lists open PO lines between two arrival dates and shows the open quantity total.

> The production solution is private. The sample uses only standard NetSuite fields.

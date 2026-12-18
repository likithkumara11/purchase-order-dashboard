<div align="center">

# 📦 Purchase Order Dashboard

**A live view of open purchase orders by arrival date, with quantity summaries for buyers**

<img src="https://img.shields.io/badge/NetSuite-SuiteScript%202.1-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Suitelet-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/SuiteQL-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Dashboard%20Portlets-0F4C81?style=flat-square"/>

</div>

![Purchase Order Dashboard](docs/purchase-order-dashboard.png)

<sub>Screens are recreated with fictional sample data. The production solution is private.</sub>

## Overview

Buyers and receiving teams need a simple answer every morning: what is arriving, when, and how much of it is still open? In standard NetSuite that answer is spread across purchase orders and several saved searches, and it usually ends up copied into a spreadsheet that is out of date by the afternoon.

The Purchase Order Dashboard pulls every open purchase order line into one filterable screen, grouped by expected arrival date. Summary tiles total the ordered, received and open quantity for whatever filter is applied, so a buyer can narrow the view to one week, one vendor or one item type and see the numbers update right away.

## Walkthrough

![Narrowing the arrival window, then filtering to one vendor](docs/purchase-order-dashboard.gif)

Narrow the arrival window to the next two days, then focus on a single vendor. The totals follow the filter.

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
| **Arrival-date view** | Lists open PO lines between any two arrival dates, grouped by day |
| **Quantity portlets** | Totals ordered, received and open quantity for the current filter |
| **Received progress** | Shows how much of each line has already arrived |
| **Category breakdown** | Splits open quantity by product category |
| **Drill-down** | Each PO number opens the purchase order in one click |
| **Fast queries** | Uses SuiteQL so large date ranges load quickly |

## Benefits

**One trusted view of incoming supply**
- Replaces several saved searches and a hand-maintained spreadsheet with one live screen
- Data comes straight from NetSuite, so everyone sees the same numbers at the same time

**Earlier warning of problems**
- Lines that are partly received or still open close to their arrival date stand out
- Buyers can follow up with vendors before a shortage reaches the sales floor or production

**Better planning for receiving and labor**
- Daily open quantities show which days will be heavy at the dock
- Managers can plan staff and space for busy weeks ahead of time

**Faster buying decisions**
- Open quantity by vendor and category shows where more supply is needed and where it is already covered
- Less time searching for data, more time acting on it

## Who Uses It

Buyers for daily supply follow-up, receiving leads for dock planning, and operations managers for weekly reviews.

## Sample Code

[`src/SL_PurchaseOrderDashboardSample.js`](src/SL_PurchaseOrderDashboardSample.js) is a small Suitelet that lists open PO lines between two arrival dates and shows the open quantity total.

> The production solution is private. The sample uses only standard NetSuite fields.

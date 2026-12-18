---
title: "Dashboard"
space: "CRM"
url: "https://docs.frappe.io/crm/dashboard"
updated: "2026-11-23"
---

The dashboard shows how your sales are doing: how many leads came in, how many deals are open or won, deal values, how long things take to close, and where your deals come from. Click **Dashboard** at the top of the sidebar to open it.

## What you see

Out of the box, the dashboard has these number cards:

- Total leads
- Ongoing deals
- Won deals
- Avg. won deal value
- Avg. deal value
- Avg. time to close a lead
- Avg. time to close a deal

And these charts:

- Sales trend
- Forecasted revenue
- Funnel conversion
- Deals by stage
- Leads by source
- Deals by source
- Deals by territory
- Deals by salesperson
- Lost deal reasons

Hover over a number card to see what it counts.

![](/files/crm-v192-dashboard-overview.png)
*Number cards and charts for the last 30 days*

![](/files/crm-v192-dashboard-charts.png)
*Further down: leads and deals by source, territory and salesperson*

## Filtering

Use the date filter at the top to pick **Last 7 Days**, **Last 30 Days** (the default), **Last 60 Days**, **Last 90 Days** or a **Custom Range**.

Sales Managers can also pick a salesperson to see only their numbers. Sales Users always see their own numbers only.

Click **Refresh** to load the latest numbers.

## Changing the layout

The dashboard layout is shared by everyone on your team. Only a System Manager can change it.

1. Click **Edit**.
2. Drag cards to move them, and drag the bottom-right corner of a card to resize it.
3. To add a card, click **Chart**, choose a chart type and the chart you want, and click **Add**. The chart types are:
   - **Number Chart** – A single number, like Won Deals or Avg Time to Close a Deal
   - **Axis Chart** – A bar or line chart, like Sales Trend or Deals by Territory
   - **Donut Chart** – A breakdown, like Deals by Stage or Leads by Source
   - **Spacer** – An empty block to leave a gap in the layout
   ![](/files/crm-v192-dashboard.gif)
   *Adding a number card in edit mode*

4. To remove a card, hover over it and click the trash icon.
5. Click **Save**. Click **Cancel** to throw away your changes.

**Reset to Default** puts back the original layout straight away.

## Dashboard settings

Go to **Settings > Dashboard**. You'll need the Sales Manager or System Manager role to see it.

![](/files/crm-v192-settings-dashboard.png)
*Settings > Dashboard*

- **Enable Forecasting** – Makes Expected Closure Date and Expected Deal Value required on every deal, so the Forecasted revenue chart has data to work with. Read more about [forecasting](https://docs.frappe.io/crm/deal#forecasting)
- **Auto Update Expected Deal Value** – Calculates Expected Deal Value from the products on the deal
- **Dashboard Currency** – The currency the dashboard shows amounts in. Deals in other currencies are converted to it. You can only set this once, so choose carefully
- **Exchange Rate Provider** – Where exchange rates come from when converting deal values. Some providers need an **Access Key**, which you get from the provider's website

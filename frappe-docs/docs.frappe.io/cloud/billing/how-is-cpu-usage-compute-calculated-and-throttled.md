---
title: "How is CPU usage / Compute calculated and throttled?"
space: "Cloud"
url: "https://docs.frappe.io/cloud/billing/how-is-cpu-usage-compute-calculated-and-throttled"
updated: "2026-11-25"
---

CPU usage is shown as **Compute** on the **Overview** tab of your site in the Frappe Cloud dashboard. It is the time your site spends on web requests in one day.

We log every request that you make to your site. For example, if you open the General Ledger report and it takes 2 seconds to generate, we add 2 seconds to your Compute usage. This time adds up as you use your site.

The Compute card shows the time your site used today, and the time your plan allows each day. For example, "0.5 hours of 2 hours" means that your site used 30 minutes today, and your plan gives 2 hours each day.

## What is counted?

- Counted: web requests, such as page loads, reports, form saves and API calls.
- Not counted: background jobs and scheduled jobs.

We measure the time from the start to the end of each request. A slow request uses more Compute than a fast request.

## When does the usage reset?

The usage resets every day at 00:00 UTC (5:30 AM IST). Unused time does not carry over to the next day.

## What happens when I reach the limit?

Your site stops accepting new web requests until the usage resets. Users see a "Too Many Requests" error (HTTP 429). Background jobs continue to run.

If this happens often, switch your site to a higher plan.

## How do I get more Compute?

1. Open your site in the Frappe Cloud dashboard.
2. On the **Overview** tab, in the **Current Plan** card, click **Change**.
3. Select a plan with more compute hours. Each plan shows its compute hours per day.

The plan change is immediate and has no downtime.

## How do I use less Compute?

- Make slow reports and pages faster.
- Do not run large reports or data imports many times in one day.
- Check for integrations that call the API of your site too often.
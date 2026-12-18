---
title: "Public Bench Update Schedule"
space: "Cloud"
url: "https://docs.frappe.io/cloud/public-bench-update-schedule"
updated: "2026-09-03"
---

Public benches (also called shared benches) get a new build every Wednesday. The build has the latest Frappe, ERPNext and Marketplace app releases. Your site moves to the new build automatically.

## Schedule


| When              | What happens                                            |
| ----------------- | ------------------------------------------------------- |
| Wednesday         | Frappe Cloud builds each public bench again             |
| Wednesday night   | Site updates start                                      |
| End of Thursday   | Almost all sites are on the new build                   |
| Every night after | Frappe Cloud retries the sites that are not updated yet |


## Update window

An update starts only between **21:00** and **05:00** in the timezone of your site. This keeps the downtime out of your work hours. A site that is Inactive or Suspended can update at any hour.

Frappe Cloud limits how many sites update at the same time on one server. If your site does not get its turn, Frappe Cloud tries again the next night, and every night after that, until the site is on the new build.

## What happens to your site

1. Frappe Cloud takes a backup.
2. The site goes offline.
3. The site starts on the new bench.

Downtime is usually less than one minute. An update that changes the database schema runs `bench migrate` and takes longer.

If the update fails, Frappe Cloud moves the site back to the old bench. The update shows the status **Recovered** and your site continues on the old build. If the recovery also fails, the status is **Fatal** and our team looks at it.

## Where to see the status

Go to your site in the dashboard and open the **Updates** tab. Each update shows its status and its steps.

## Can I stop the automatic update?

1. Sites on a public bench always update automatically. The **Configure** button that turns off automatic updates is only available for sites on a private bench.

To control when your site updates, [move the site to a private bench](https://docs.frappe.io/cloud/sites/move-site-to-private-bench). On a private bench you select the apps, the update time and the day.
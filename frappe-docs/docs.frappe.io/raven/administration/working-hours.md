---
title: "Working hours"
space: "Raven"
url: "https://docs.frappe.io/raven/administration/working-hours"
updated: "2026-11-07"
---

Working hours set when quiet hours begin and end for everyone on the site. Outside them, Raven reminds people that they can send messages without notifying anyone. Only Raven Admins and System Managers can set working hours. Ask one to do it.

## Set working hours

1. Open **Settings > Preferences**.
2. Under **Quiet hours**, click the button next to **Working hours**.
3. Turn on **Enable quiet hours**, which turns working hours on.
4. Set **Working hours start** and **Working hours end**.
5. Click **Save**.

<picture>
  <source srcset="/files/raven-dark-admin-preferences.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-admin-preferences.webp" alt="The admin rows at the end of Preferences" width="704">
</picture>

<picture>
  <source srcset="/files/raven-dark-admin-working-hours.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-admin-working-hours.webp" alt="The Quiet hours dialog" width="560">
</picture>

- Times are in the site time zone. Everyone gets the same hours, wherever they are.
- Times are rounded to the nearest half hour.
- The start and end can't be the same.
- An end before the start is an overnight shift, such as 10:00 PM to 6:00 AM.
- The hours are the same for every day of the week.

Other people get the new hours the next time they open or reload Raven. To turn working hours off, open the dialog again, turn off **Enable quiet hours** and click **Save**.

## What people see

Outside working hours, a banner above the message box reminds people. Each person chooses what Raven does for them, under **Messaging after hours** in **Settings > Preferences**. See [Quiet hours](wiki:7ba42e351f1f).

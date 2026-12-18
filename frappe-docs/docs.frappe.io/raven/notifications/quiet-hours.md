---
title: "Quiet hours"
space: "Raven"
url: "https://docs.frappe.io/raven/notifications/quiet-hours"
updated: "2026-11-07"
---

Quiet hours let you send messages outside your organization's working hours without sending the people you message a push notification.

:::note
Quiet hours work only when an admin has set working hours for your organization. See [Working hours](wiki:c9d5fc49dcf3).
:::

## Choose what happens after hours

In **Settings > Preferences**, under **Quiet hours**, pick an option for **Messaging after hours**. Working hours are the same every day and use the site time zone, not your device's.

| Option | What it does |
| :--- | :--- |
| Suggest sending silently | A banner above the message box suggests sending without notification. Messages are sent as usual unless you choose to send silently. This is the default. |
| Always send silently | Messages are sent without notification. A banner says so. |
| Do nothing | No banner. Messages are sent as usual. |

## The banner

<picture>
  <source srcset="/files/raven-dark-notifications-quiet-banner.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-notifications-quiet-banner.webp" alt="The quiet hours banner, with its menu open" width="736">
</picture>

- **⋮** on the banner changes the option. The menu has the same three options as Preferences. Raven Admins and System Managers also get **Change organization's working hours** there.
- **×** hides the banner until the next time working hours end.

## Send one message silently

Click the arrow next to **Send**, then **Send without notification**, or press **Ctrl + Shift + Enter**, or **⌘ + Shift + Enter** on a Mac.

With **Always send silently**, the arrow next to **Send** offers **Send with notification** instead, for one message that should notify people.

<picture>
  <source srcset="/files/raven-dark-notifications-quiet-auto.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-notifications-quiet-auto.webp" alt="The banner and Send button with Always send silently" width="736">
</picture>

A silent message still counts as unread. If it mentions someone, the mention still shows on their **Notifications** page.

## On the mobile app

Settings is on the computer only. Choose the option on a computer, or from **⋮** on the banner. To send one message silently, touch and hold the send button, then tap **Send without notification**.

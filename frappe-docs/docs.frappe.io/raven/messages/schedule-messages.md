---
title: "Schedule messages and send silently"
space: "Raven"
url: "https://docs.frappe.io/raven/messages/schedule-messages"
updated: "2026-11-07"
---

The arrow next to **Send** has two more ways to send a message: without a notification, or at a later time.

<picture>
  <source srcset="/files/raven-dark-messages-send-options.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-messages-send-options.webp" alt="The send options menu" width="736">
</picture>

## Send without notifying anyone

Click the arrow next to **Send**, then **Send without notification**, or press **Ctrl + Shift + Enter**, or **⌘ + Shift + Enter** on a Mac.

Nobody gets a push notification for the message. It still counts as unread, and mentions still show in [in-app notifications](wiki:f999c29a32f9).

If **Messaging after hours** in **Settings > Preferences** is **Always send silently**, every message you send outside working hours is silent, and the menu offers **Send with notification** instead. See [Quiet hours](wiki:7ba42e351f1f).

## Schedule a message

Click the arrow next to **Send**, point to **Schedule message**, and click a time.

<picture>
  <source srcset="/files/raven-dark-messages-schedule-menu.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-messages-schedule-menu.webp" alt="The schedule times in the send options menu" width="736">
</picture>

The times are **Morning** 9:00 AM, **Afternoon** 1:00 PM and **Evening** 6:00 PM, for **Today**, **Tomorrow** and the next working day. Times that have passed are not offered. The next working day is listed when it is not tomorrow, for example on a Friday. Working days come from your holiday list in Frappe HR, or your company's holiday list in ERPNext. Without either, Saturday and Sunday are days off.

A note above the message box says when the message will be sent.

### Pick your own time

1. In the **Schedule message** menu, click **Custom date & time…**.
2. Pick a date and a time under **Delivery time**.
3. Click **Schedule**.

<picture>
  <source srcset="/files/raven-dark-messages-schedule-dialog.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-messages-schedule-dialog.webp" alt="The dialog to pick a date and time" width="720">
</picture>

Only text can be scheduled: not a message with files, a reply, or a message in a thread. You need to be a member of the channel.

## Scheduled messages

**Scheduled Messages** in the left rail lists your scheduled messages by the day they will be sent. A conversation with a scheduled message also shows a note above the message box, with a **View** link to the list.

**⋯** on a message has **Send now**, **Edit** and **Delete**. **Edit** changes the text and the delivery time.

<picture>
  <source srcset="/files/raven-dark-messages-scheduled-list.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-messages-scheduled-list.webp" alt="A scheduled message and its actions">
</picture>

If a message can't be sent at its time, it shows **Failed** with the reason. Edit it and pick a new time to try again.

Agent messages that repeat on a schedule are set up elsewhere. See [Recurring agent messages](wiki:ee12bcc84a4b).

## On the mobile app

Touch and hold the send button for the send options.

<picture>
  <source srcset="/files/raven-dark-ios-send-options.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-ios-send-options.webp" alt="The send options on the mobile app" width="300">
</picture>

Your scheduled messages are under **Profile > Scheduled messages**. Tap a message to send it now, edit it or delete it.

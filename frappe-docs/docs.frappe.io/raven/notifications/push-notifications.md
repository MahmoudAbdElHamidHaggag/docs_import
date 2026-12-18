---
title: "Push notifications"
space: "Raven"
url: "https://docs.frappe.io/raven/notifications/push-notifications"
updated: "2026-11-07"
---

Push notifications are alerts on your computer or phone, even when Raven is not open. They are separate from the [Notifications page](wiki:f999c29a32f9) inside Raven.

:::note
Push notifications work once your site is registered with Raven Cloud. On Frappe Cloud this happens by itself. Elsewhere an admin sets it up, and until then the options on this page are not shown. See [Set up push notifications](wiki:3f1045bb19af).
:::

## Turn on push notifications in a browser

Click your photo at the bottom of the left rail, then **Enable Notifications**, and allow notifications when the browser asks. **Disable Notifications** in the same menu stops them. Each browser is turned on separately.

<picture>
  <source srcset="/files/raven-dark-notifications-user-menu.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-notifications-user-menu.webp" alt="The menu under your photo, with Enable Notifications" width="288">
</picture>

If you blocked notifications for your Raven site before, the browser does not ask again. Allow the site in the browser's settings, then click **Enable Notifications** again.

## Turn on push notifications on a phone

In a phone browser, tap **Profile** at the bottom of the screen, turn on **Push notifications**, and allow them when the phone asks.

On an iPhone or iPad, Safari sends push notifications only to web apps on the Home Screen, and needs iOS 16.4 or later. Add Raven first:

1. Open your Raven site in Safari.
2. Tap the share button, then **Add to Home Screen**.
3. Open Raven from the Home Screen and turn on push notifications.

The mobile app asks to send notifications after you sign in. To change it later, tap **Profile**, then turn **Push notifications** on or off.

## Messages that notify you

- Every message in your direct messages.
- Every message in channels you are a member of.
- Every message in threads you are part of: threads you started or joined, threads on your messages, and threads where someone mentioned you.
- A reminder you set on a message, when it is due.

The notification says who sent the message and where, "mentioned you" for a mention and "replied" for a reply to your message.

You don't get a push notification for:

- Your own messages.
- Messages sent with **Send without notification**, including messages sent silently during [quiet hours](wiki:7ba42e351f1f).
- Any message in a [muted channel](wiki:1fa5e4f8bfb5), mentions included.
- Messages in your direct message with yourself.

Setting your availability to **Do not disturb** does not stop push notifications.

---
title: "Set up push notifications"
space: "Raven"
url: "https://docs.frappe.io/raven/administration/set-up-push-notifications"
updated: "2026-11-07"
---

Raven sends push notifications through Raven Cloud, a service run by the Raven team at cloud.ravenchat.ai. Your site sends each notification to Raven Cloud, which delivers it to people's browsers and phones. An admin registers the site with Raven Cloud once, and people can turn on push notifications after that.

Entering the Raven Cloud keys and registering the site need the System Manager role. Syncing device data needs the Raven Admin role. A Raven Admin who is not a System Manager sees the **Notifications** tab but can't change the keys.

## Sites on Frappe Cloud

On Frappe Cloud, Raven registers the site with Raven Cloud by itself, in the background. You need no Raven Cloud account or keys. If push notifications don't work after a few minutes, a System Manager can open **Settings > Notifications** and click **Register Site on Raven Cloud** to try again.

## Set up Raven Cloud

1. Create an account at cloud.ravenchat.ai and add your site there.
2. Copy the API key and API secret it gives you.
3. In Raven, open **Settings > Notifications**.
4. Paste them into **Push Notification API Key** and **API Secret**.
5. Click **Save**.
6. Click **Register Site on Raven Cloud**.

<picture>
  <source srcset="/files/raven-dark-admin-push.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-admin-push.webp" alt="Settings, on the Notifications tab">
</picture>

Leave **Push Notification Server URL** as `https://cloud.ravenchat.ai` unless you run your own Raven Cloud.

Raven registers the site under the domain name of its URL. If your site moves to a new domain, click **Re-Register Site on Raven Cloud**, then sync.

:::note
Raven does not send push notifications from a site in developer mode, or from a site whose URL starts with `http://localhost` or `http://127.0.0.1`.
:::

## Sync device data

Click **Sync Data to Raven Cloud** to send Raven Cloud the devices that already have notifications turned on. New devices are sent on their own, so you only need this after you register again, for example after a domain change or a move from the old Frappe Cloud service. The sync runs in the background.

## Next steps

Each person turns on push notifications for their own browser or phone. See [Push notifications](wiki:0e6987e961d0).

## Sites that used the Frappe Cloud service

Older versions of Raven could send push notifications through a Frappe Cloud service. The current Raven app only supports Raven Cloud. If your site still uses the old service, **Settings > Notifications** says so.

<picture>
  <source srcset="/files/raven-dark-admin-push-frappe-cloud.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-admin-push-frappe-cloud.webp" alt="The notice for sites on the old service" width="720">
</picture>

To move to Raven Cloud:

1. Click **Switch to Raven Cloud**.
2. Enter the API key and API secret from cloud.ravenchat.ai.
3. Click **Save**.
4. Click **Register Site on Raven Cloud**.
5. Click **Sync Data to Raven Cloud**.

Steps 1 to 4 need the System Manager role. Step 5 needs the Raven Admin role. Raven Admins who are not System Managers see "Ask a System Manager to switch." in place of the button.

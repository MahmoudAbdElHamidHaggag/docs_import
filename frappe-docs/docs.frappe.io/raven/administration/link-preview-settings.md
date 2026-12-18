---
title: "Link preview settings"
space: "Raven"
url: "https://docs.frappe.io/raven/administration/link-preview-settings"
updated: "2026-11-07"
---

Raven shows a preview under links in messages. Raven Admins and System Managers can turn on join cards for Frappe Meet links and block previews for some links, for everyone on the site. Ask one to do it. The settings are at the end of **Settings > Preferences**, under **Link previews**.

<picture>
  <source srcset="/files/raven-dark-admin-preferences.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-admin-preferences.webp" alt="The admin rows at the end of Preferences" width="704">
</picture>

## Frappe Meet sites

Frappe Meet can run on any Frappe site, so Raven needs the list of sites where it runs. Links to a meeting on a listed site show a card with a **Join** button. A meeting link looks like `https://meet.example.com/meet/<meeting ID>`.

1. Next to **Frappe Meet sites**, click **Configure**.
2. Click **Add site**.
3. Enter the site's address, such as `meet.example.com`. A full URL works too.
4. Click **Save**.

<picture>
  <source srcset="/files/raven-dark-admin-meet-sites.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-admin-meet-sites.webp" alt="The Frappe Meet sites dialog" width="560">
</picture>

To remove a site, click **×** on its row, then **Save**.

## Blocked link previews

Links on this list never show a preview. The link itself still works, and it is still listed under the channel's links.

1. Next to **Blocked link previews**, click **Configure**.
2. Click **Add link**.
3. Enter a domain or a URL. Check **Exact** to block only that one URL.
4. Click **Save**.

<picture>
  <source srcset="/files/raven-dark-admin-blocked-links.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-admin-blocked-links.webp" alt="The Blocked link previews dialog" width="560">
</picture>

- `example.com` blocks every link on example.com and its subdomains, such as `blog.example.com`.
- `example.com/careers` with **Exact** checked blocks only that URL. Other pages on example.com still show previews. `http` and `https` count as the same.

A block also hides previews on messages sent before you added it. To remove a row, click **×** on it, then **Save**.

Other people see the change after they reload Raven.

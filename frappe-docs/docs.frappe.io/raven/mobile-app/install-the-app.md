---
title: "Install the app and sign in"
space: "Raven"
url: "https://docs.frappe.io/raven/mobile-app/install-the-app"
updated: "2026-11-07"
---

The Raven app for iPhone, iPad and Android connects to the same Frappe site you use Raven on in a browser.

## Install the app

- **iPhone and iPad:** [Raven on the App Store](https://apps.apple.com/app/raven-mobile/id6741682327)
- **Android:** [Raven on Google Play](https://play.google.com/store/apps/details?id=raven.thecommit.company)

Your site must run Raven 3.1.0 or later. If you are not sure, ask your admin.

## Sign in

1. Under **Site address**, enter your site's address, such as `yourcompany.frappe.cloud`.
2. Tap **Add site**.
3. On your site's sign-in page, sign in with the account you use in the browser.

<picture>
  <source srcset="/files/raven-dark-phones-add-site+home.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-phones-add-site+home.webp" alt="Entering a site address, and the channel list after signing in" width="624">
</picture>

## Sign-in errors

| Message | What it means |
| :--- | :--- |
| Could not reach this site. | The address is wrong, or the site is down. Check the address and your connection. |
| This does not look like a Raven site. | The address is a website, but Raven is not installed on it. |
| This site runs an older Raven. Ask its admin to update. | The site runs a version of Raven older than 3.1.0. |
| This site has no OAuth client for the app. Ask its admin to set one up in Raven Settings. | The site is missing the sign-in setup the app needs. See the note for admins below. |
| The site is in maintenance mode. Try again in a few minutes. | The site is being updated. |

:::note[For admins]
The app signs in through an OAuth client on your site. Raven creates it when Raven is installed or updated to 3.1.0, and links it in **Raven Settings**. If the app reports that the client is missing, a system administrator can create it again by running `bench execute raven.api.raven_mobile.create_oauth_client` on the server.
:::

## Push notifications

The app asks to send notifications after you sign in. They work once the site is registered with Raven Cloud. See [Push notifications](wiki:0e6987e961d0).

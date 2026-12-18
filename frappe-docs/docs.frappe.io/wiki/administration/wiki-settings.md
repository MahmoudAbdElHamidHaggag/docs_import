---
title: "Wiki settings"
space: "Wiki"
url: "https://docs.frappe.io/wiki/administration/wiki-settings"
updated: "2026-11-03"
---

Wiki settings apply to the whole site and to every space on it. Only a Wiki Manager or a System Manager can change them.

## Open the settings

1. In the sidebar, click **Frappe Wiki** at the top.
2. Click **Settings**.

You can also press `Ctrl+K` (`Cmd+K` on a Mac), type `settings` and pick **Settings**.

The **Wiki Settings** dialog has four tabs: **General**, **Feedback**, **Header & Robots** and **GitHub Sync**. A switch saves its change when you click it.

<picture>
  <source srcset="/files/gitimg-bc8abe92cb56da7f03847827b5273eb29f79c87b.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/gitimg-efeba02147861572de5a451a738b1c851254f958.webp" alt="The General tab of the Wiki Settings dialog">
</picture>

## General

| Setting | What it does | Default |
| :--- | :--- | :--- |
| **Enable Table of Contents** | Shows a table of contents, made from the headings, on published pages. | On |
| **Auto Convert Image to WebP** | Converts PNG and JPEG images to WebP when you upload them in the editor. WebP files are smaller, so pages load faster. Images that GitHub Sync imports are converted too. | On |
| **Auto Generate Meta Images** | Makes a social preview image for each page that has no meta image of its own. See [Social cards](/wiki/seo-and-aeo/social-cards). | On |
| **Enable View Tracking** | Counts visits to published pages. The **Overview** page shows these counts. See [View tracking](/wiki/analytics/view-tracking). | Off |

**Auto Generate Meta Images** shows only when the server has an image renderer.

Images that you uploaded before you turned on WebP conversion stay as they are.

## Feedback

| Setting | What it does |
| :--- | :--- |
| **Enable Feedback** | Shows the **Feedback Submission Limit** setting. |
| **Feedback Submission Limit** | The number of feedback entries that one IP address can send in one hour. The default is `3`. If you set `0`, the limit is `20`. |

:::note
The feedback widget on a page shows only when the space has **Collect Feedback** on. You set it in the space settings, on the **Access** tab. See [Reader feedback](/wiki/analytics/reader-feedback).
:::

## Header & Robots

**<head> HTML** is HTML that the wiki adds to the `<head>` of every public wiki page. Use it for an analytics script, a site verification tag or extra `<meta>` tags.

1. Type or paste the HTML.
2. Click **Save**.

The **Unsaved changes** badge shows until you save.

<picture>
  <source srcset="/files/gitimg-6e5cf27aca7ed842721ab48aa3a350217d943cc7.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/gitimg-58f95b4a3b42a8097af3a21103f4764ce460393a.webp" alt="The Header & Robots tab with the head HTML box and the Save button">
</picture>

:::caution
The wiki does not check this HTML. A broken tag or script can break every public page. Add only code that you trust.
:::

To keep one page out of search engines, use the page settings instead. See [Hide a page from search engines](/wiki/seo-and-aeo/hide-from-search-engines).

## GitHub Sync

This tab holds the GitHub App that GitHub Sync uses. See [Connect a repository](/wiki/github-sync/connect-a-repository).

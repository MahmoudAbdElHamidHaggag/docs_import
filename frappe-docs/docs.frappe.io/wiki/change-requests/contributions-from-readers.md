---
title: "Contributions from readers"
space: "Wiki"
url: "https://docs.frappe.io/wiki/change-requests/contributions-from-readers"
updated: "2026-11-03"
---

A space can let its readers propose changes. A reader with Read access then creates a change request, and a user with Write access reviews it.

## Turn contributions on or off

Contributions are on for a new space.

1. Open the space.
2. In the sidebar, click **Space actions** (**...**) next to the space name, then click **Space settings**.
3. Click **Access**.
4. Turn **Accept Contributions** on or off.

<picture>
  <source srcset="/files/gitimg-73b73b3049ab4f3c23c185a858017e19d26c381f.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/gitimg-e8add88a59a6c3ee6139f059849aefd96ee1500f.webp" alt="The Access settings of a space with the Accept Contributions switch">
</picture>

Only users with Write access to the space can change this setting.

When contributions are on:

- Readers with Read access can create and edit change requests in the space.
- The published page shows an **Edit** button to everyone. A visitor who is not logged in must log in first.

When contributions are off:

- Only users with Write access can create change requests in the space.
- The published page shows **Copy** instead of **Edit** to readers.
- The space opens in read mode for readers in the app.

Users with Write access can always edit, whatever the setting.

:::note
Contributions are always off in a space that syncs from GitHub. Its pages are edited on GitHub. See [Edit on GitHub](/wiki/github-sync/edit-on-github).
:::

## Propose a change as a reader

1. On the published page, click **Edit**. The page opens in the editor.
2. In the **New change request** dialog, enter a **Title** and, if you like, a **Description**.
3. Click **Start editing** and make your changes.
4. Click **Submit for review**, then click **Submit**.

A reader cannot approve or merge. Your change request shows on the **My Change Requests** tab of the **Change Requests** page. You get a notification when a reviewer acts on it. See [Submit for review](/wiki/change-requests/submit-for-review).

## Review contributions

Contributions go through the same review as all other change requests.

- Open a page in the space and click the change requests icon in the page header. The **Change requests** panel lists the submitted change requests in the space.
- A Wiki Manager sees all of them on the **All in review** tab of the **Change Requests** page.
- To give a contribution to a reviewer, assign it to them. It then shows on their **Assigned to me** tab.

<picture>
  <source srcset="/files/gitimg-1108f51d3f3a5c554109a8bdc2690800f8d74657.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/gitimg-04f6e38f847ad9c8408b0480f82cc0bf06578dff.webp" alt="The Change requests panel of a space with change requests from employees">
</picture>

See [Review a change](/wiki/change-requests/review-a-change) and [Merge and resolve conflicts](/wiki/change-requests/merge-and-resolve-conflicts).

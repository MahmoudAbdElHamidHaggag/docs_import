---
title: "Step 1: Create a space"
space: "Wiki"
url: "https://docs.frappe.io/wiki/quick-start/create-a-space"
updated: "2026-11-03"
---

This quick start follows one page from the first draft to the live site. Grace Park is a Wiki Manager at Northstar Labs. She makes a private space for the engineering team, writes a page about deployments, and Priya Raman reviews it.

In this step, Grace creates the space. Only users with the Wiki Manager or System Manager role can create a space.

## Create the space

1. Open `/wiki-app`.
2. At the bottom of the sidebar, click **New Space**.
3. In **Space Name**, type `Engineering Handbook`. The **Route** fills in from the name.
4. Change **Route** to `engineering`. The space will be at `/engineering` on your site.
5. Click **Create**.

<picture>
  <source srcset="/files/gitimg-400df3d45d96eb15dc11f26ece0006e95a457a72.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/gitimg-9850c73602c75b7731dba07594a5c4038bb9ec9e.webp" alt="The Create Wiki Space dialog with the name Engineering Handbook and the route engineering">
</picture>

The space opens. It has no pages yet.

## Choose who can read it

A new space is open to every signed-in user. Grace wants only employees to read it, and only reviewers to approve changes.

1. In the sidebar, click **⋯** next to the space name, then click **Space settings**.
2. Click **Access**.
3. In **Search role to add**, type `Employee`, select it and click **Add**. Keep its access at **Read**.
4. Add `Wiki Approver` the same way. Set its access to **Write**.
5. Click **Save**.

<picture>
  <source srcset="/files/gitimg-ffb0a750c02caa1da7bc104c7a5541e61f9ae1f9.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/gitimg-59592d420cda3c983414c373159bf672a7325204.webp" alt="The Access settings of Engineering Handbook with Employee at Read and Wiki Approver at Write">
</picture>

Now only users with the Employee role can read the space. Priya has the Wiki Approver role, so she can approve changes. As a Wiki Manager, Grace always has full access.

:::tip
To make a space public, add the `Guest` role with **Read** access.
:::

## More options

The space has more settings, such as its icon, its logo and GitHub sync. See:

- [Create a space](/wiki/spaces/create-a-space)
- [Space appearance](/wiki/spaces/space-appearance)
- [Who can read and write](/wiki/spaces/who-can-read-and-write)

## Next

[Step 2: Write your first page](/wiki/quick-start/write-your-first-page)

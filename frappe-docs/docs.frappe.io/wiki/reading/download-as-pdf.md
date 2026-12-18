---
title: "Download as PDF"
space: "Wiki"
url: "https://docs.frappe.io/wiki/reading/download-as-pdf"
updated: "2026-11-03"
---

Readers can save a page of a space as a PDF file, if the space allows it.

## Download a page

1. Open the page in the reader.
2. Click the arrow at the right of the button next to the page title.
3. Click **Download**.

<picture>
  <source srcset="/files/gitimg-316f7f04942f366c0bd011015cc429381f84faaf.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/gitimg-20b3c3463b6eb5c8fe4630108b4e5b53ebab7366.webp" alt="The page actions menu with the Download action">
</picture>

The item shows **Preparing…** while the wiki makes the file. Then the browser saves it. The file name is the last part of the page URL, for example `create-a-channel.pdf`.

On a phone, the button is above the page title.

## What the PDF contains

- The space name and the groups above the page.
- The page title.
- The **Last Updated** date.
- The page content.

The PDF does not have the sidebar, the header or the feedback widget.

## Turn PDF download on or off

**Allow PDF Download** is on for new spaces. Only users with write access to the space can change it.

1. Open the space, click **...** next to its name, and click **Space settings**.
2. Click **Access**.
3. Turn **Allow PDF Download** on or off.

<picture>
  <source srcset="/files/gitimg-cd2586805932db82da105b0f2d1b7c71e3c26246.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/gitimg-c362faab2a34c5a23e347f6f47c7050ce38eea15.webp" alt="The Allow PDF Download switch in the Access panel">
</picture>

When it is off, the reader does not show **Download**, and the server refuses PDF requests for the pages of the space.

:::note
A reader can download only pages that they can read. Groups and external links have no PDF.
:::

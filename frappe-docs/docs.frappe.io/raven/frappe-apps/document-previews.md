---
title: "Document previews"
space: "Raven"
url: "https://docs.frappe.io/raven/frappe-apps/document-previews"
updated: "2026-11-07"
---

Document previews set which fields a document card shows in the chat, for each type of document from any Frappe app on your site.

<picture>
  <source srcset="/files/raven-dark-apps-previews.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-apps-previews.webp" alt="Document Previews, with the fields on the left and a sample card on the right">
</picture>

Only a System Manager can change the fields. Ask one to do it.

## Choose the fields for a document type

1. Open **Settings > Document Previews**.
2. Under **Configure**, pick a document type.
3. Check the fields you want on the card. **Search fields** finds a field.
4. Click **Update**.

**Preview** shows the card for the most recently changed document of that type. Pick another document to see its card.

## What the card shows

| Part of the card | Where it comes from |
| :--- | :--- |
| Title | The title field of the document type. |
| Image | The image field of the document type, if it has one. |
| ID | The name of the document. |
| Fields | The fields you checked. |

If no fields are checked, the card shows the mandatory fields of the document type. A field with no value is left off.

The change applies to every card for that document type, in every channel, for everyone. Desk uses the same setting for the preview it shows when you point to a link. People see a card only for a document they have permission to read.

---
title: "Frappe HR"
space: "Raven"
url: "https://docs.frappe.io/raven/frappe-apps/frappe-hr"
updated: "2026-11-07"
---

With Frappe HR installed, Raven can show who is on leave today and create a channel for each department.

<picture>
  <source srcset="/files/raven-dark-apps-hr-settings.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-apps-hr-settings.webp" alt="Settings, on the Frappe HR tab">
</picture>

Only Raven Admins and System Managers can change these settings. Ask one to do it. If Frappe HR is not installed, the settings can't be changed.

| Setting | What it does |
| :--- | :--- |
| Show if a user is on leave | Shows people who are on leave today. |
| Create a channel for each department | Creates a channel for each new department and adds the department's employees to it. |
| Department channel type | Whether department channels are **Public** or **Private**. |
| Choose workspaces based on companies | The workspace that gets the department channels of each company. |


## Show who is on leave

Open **Settings > Frappe HR**, turn on **Show if a user is on leave** and click **Save**.

A person is on leave today when they have a submitted attendance record for today with the status **On Leave**. Frappe HR makes these records when a leave application is approved and submitted. The employee record must have the person's user in its **User ID** field. A half day of leave does not count.

The profile card of a person on leave shows **On Leave**, and their photo gets a palm tree.

<picture>
  <source srcset="/files/raven-dark-apps-hr-badge.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-apps-hr-badge.webp" alt="A profile card with the On Leave badge" width="320">
</picture>

**On Leave** also shows at the top of a direct message with that person. When you mention someone on leave, a note above the message box says so. You can still send the message.

<picture>
  <source srcset="/files/raven-dark-apps-hr-mention.webp" media="(prefers-color-scheme: dark)">
  <img src="/files/raven-light-apps-hr-mention.webp" alt="The note above the message box after mentioning someone on leave" width="736">
</picture>

## Create a channel for each department

1. Open **Settings > Frappe HR**.
2. Turn on **Create a channel for each department**.
3. Under **Department channel type**, pick **Public** or **Private**.
4. Under **Choose workspaces based on companies**, click **Add**, then pick a **Company** and the **Workspace** for its department channels. Add a row for each company.
5. Click **Save**.

The setting needs at least one company in the list before you can save.

From then on:

- When a department is created in Frappe HR, Raven creates a channel for it in the workspace of the department's company. The channel is named after the department, with hyphens in place of spaces.
- When an employee is created in a department, Raven adds them to its channel. When they move to another department, Raven moves them to the new channel.
- When a department is deleted, its channel is deleted too. When an employee is deleted, they are removed from the channel.

Employees are added only if their record has a **User ID** and that user is in Raven.

:::caution
Raven creates channels only for departments made after you turn this on, not for departments that already exist. It also skips group departments, disabled departments, and departments of a company that is not in the list.
:::

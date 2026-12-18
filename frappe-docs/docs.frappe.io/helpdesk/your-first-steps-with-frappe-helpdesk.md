---
title: "Setup Guide"
space: "Helpdesk"
url: "https://docs.frappe.io/helpdesk/your-first-steps-with-frappe-helpdesk"
updated: "2026-11-20"
---

Welcome to Frappe Helpdesk. This guide takes you from a fresh site to answering your first customer emails in about 15 minutes.

## Finding your way around

Your team works in the **Agent portal**, which opens when you log in. Customers use the **Customer portal** at **/help**, where they can search your help articles, raise tickets and follow them under **My tickets**. Everything you need to set up lives in **Settings**: click your brand name at the top left, then **Settings**.



![](/files/imagefa888a.webp)
*Ticket list in Agent Portal*



On Frappe Cloud, a short setup opens the first time you log in. You set your password, add your company name and logo, and connect your support email. If you connect one, you can invite your agents there too. Everything after the password can be skipped and done later from Settings.



![](/files/hd-fs-w2-workspace.jpg)
*Setup: your company name and logo, with a preview of your help portal*



After that, a **Getting started** checklist in the sidebar walks you through the same steps as this guide, and ticks them off as you go.



![](/files/imagebd3ae3.webp)
*Getting started checklist*

## 1. Connect your support email

If you skipped it during setup, go to **Settings → Email Accounts → New** and pick your provider.

- **Gmail and Outlook:** on Frappe Cloud, click the provider and sign in. No password needed. With Google Workspace, your admin has to allow Frappe once, and Helpdesk shows them the steps. A personal Gmail address connects with an app password, and a personal Outlook.com address can receive email but not send it.
- **Yahoo and Yandex:** use an **app password** instead of your regular one.
- **Frappe Mail:** connect with an API key.
- **SendGrid and SparkPost:** for sending email only.
- **Custom email:** any other mailbox, including one on your own domain, with its IMAP and SMTP details.

On a self-hosted site, Gmail and Outlook use an app password too.



Keep **Receive email** and **Send email** on. If you add more than one address, choose the default for incoming and outgoing email in the Email Accounts list. Helpdesk checks the login when you save, so you'll know right away if something's off.



![](/files/hd-fs-y-email-new.jpg)
*Settings → Email Accounts → New*



A dedicated address like [support@yourcompany.com](mailto:support@yourcompany.com) works best, since Helpdesk pulls in recent emails from the inbox as tickets. You can add more than one address, and replies always go out from the one the customer wrote to.



**Test it.** Send an email to your support address from a personal account. It shows up in **Tickets** within a few minutes. Reply from Helpdesk, then reply back from your inbox, and you'll see the whole conversation stay in one ticket.



![](/files/image120ce9.webp)
*Back and forth via emails in ticket*



**Two settings worth turning on.** Both are off by default:

- **Acknowledgement email** lets customers know you got their email. Turn it on in **Settings → Email Notifications**.
- **Auto update status** moves a ticket to **Replied** when you answer, and back to **Open** when the customer writes back. Find it in **Settings → General → Ticket Settings**.

## 2. Bring in your team

### a. Invite your agents

Go to **Settings → Invite Agents**, add their emails, pick a role, and click **Send Invites**. If you connected your email during setup, you may have done this already.

- **Agent** works on tickets
- **Manager** works on tickets and can change settings like teams, SLAs, and assignment rules
- **Admin** can change everything



![](/files/image33c5d7.webp)
*Invite agents*

### b. Set up teams

Teams group your agents, like Billing or Technical Support. You'll already have two to start with, **Billing** and **Product Experts**. Go to **Settings → Teams** to rename them or add your own, then add agents to each one.



Each team gets its own assignment rule automatically. When a ticket is set to a team, Helpdesk hands it to the next agent in that team, taking turns.



![](/files/image26be52.webp)
*Team members*

### c. Assign tickets automatically

Team rules cover the basics. If you want more, like sending every urgent ticket to your senior agents, go to **Settings → Assignment Rules → New**. Set a condition, pick the agents, and choose whether they take turns or tickets go to whoever has the fewest open. [Read more about assignment rules](https://docs.frappe.io/helpdesk/assignment-rule).



![](/files/image746e8f.webp)
*Set conditions in Assignment Rules*

![](/files/imagebc7223.webp)
*Set schedule in Assignment Rules*

![](/files/image24cb3b.webp)
*Add assignees to the rule*

## 3. Set response times

An SLA is your promise about how fast you'll reply and resolve. Helpdesk comes with one called **Standard** that's already on:


| Priority | First response | Resolution |
| -------- | -------------- | ---------- |
| Urgent   | 30 minutes     | 2 hours    |
| High     | 1 hour         | 4 hours    |
| Medium   | 8 hours        | 24 hours   |
| Low      | 24 hours       | 72 hours   |


Time only counts during working hours, Monday to Friday, 10 AM to 6 PM. Every ticket shows a timer, so your team can see what's due next.



Change the times, your working hours (including a break, like lunch, when the clock pauses), or add public holidays in **Settings → SLA Policies** and **Settings → Business Holidays**. [Read more about SLAs](https://docs.frappe.io/helpdesk/service-level-agreement).



![](/files/image64c511.webp)
*Set your response times*

![](/files/image6f51c9.webp)
*Define work schedule and holidays*

## 4. Make your logo yours

If you added your logo during setup, you're done. To change it, or to add a favicon, go to **Settings → General → Branding**. Your name and logo show up for your team and your customers.



![](/files/image5357ec.webp)
*Branding and logo*

## 5. Working on tickets

Open any ticket and everything is in one place: the full email conversation, the SLA timer, and who it's assigned to.

- Click **Reply** to email the customer. It goes out from your support address.
- Click **Comment** to leave a note only your team can see. Mention a teammate with @ to pull them in.
- Change the priority, team, or assignee from the panel on the right.



![](/files/image5c24e0.webp)
*Ticket view*



A few things that save a lot of time:

- **Saved replies.** Save answers you send often. A saved reply can also update the ticket when you send it, like setting it to Resolved and adding a tag. Set them up in **Settings → Saved Replies**.
- **Cmd + K** (or Ctrl + K) opens a quick search to jump to any ticket or action.
- **Bulk actions.** Select several tickets in the list to reply to, edit, or assign them all at once. Handy when lots of people email about the same thing.
- **Away status.** Set yourself as Away from your profile menu and assignment rules will skip you.



![](/files/image7d9762.webp)
*Saved replies*

## 6. What next

Once email is running smoothly, a few things are worth a look:

- **[Knowledge Base](https://docs.frappe.io/helpdesk/knowledge-base):** Write help articles and share links in your replies. Customers using the portal will see them suggested as they type.
- **[Customer portal](https://docs.frappe.io/helpdesk/customer-portal):** Customers search your help articles and raise or follow tickets at **/help**. Open it from the menu under your brand name → **Customer portal**.
- **Dashboard:** See how your team is doing on response times, open tickets, and feedback.
  ![](/files/image28bb36.webp)
  *Organization dashboard*
- **Integrations:** Explore [telephony](https://docs.frappe.io/helpdesk/twilio), the [ERPNext integration](https://docs.frappe.io/helpdesk/integration/erpnext), email signatures, and more.

## Resources

- [Documentation](https://docs.frappe.io/helpdesk/introduction?utm_source=setup_guide)
- [Support](https://support.frappe.io/helpdesk)
- [Other Frappe products](https://frappe.io/products?utm_source=setup_guide)
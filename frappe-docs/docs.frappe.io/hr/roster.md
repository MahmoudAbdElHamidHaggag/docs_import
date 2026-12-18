---
title: "Roster | Frappe HR Documentation"
description: "Plan shifts on the Frappe HR Roster: see each employee's shifts, holidays and leave for a month, and add, change, move or swap shifts directly on the calendar."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/roster"
updated: "2026-11-04"
---

The production supervisor at the Nova Industries Pune branch plans the press-line crew for December 2026. Meera Kapoor, Arjun Pawar and Neha Gokhale are on the Evening Shift in the week of 7 December, and Pooja Nair is on the Evening Shift with no end date. Siddharth Iyer still needs a Day Shift for the week of 14 December, and Neha has asked for Friday, 11 December off, so Tanvi Jadhav covers for her.



The **Roster** shows this plan on one screen: one row for each employee and one column for each day of the month. Each cell shows the employee's shifts, holidays and approved leave for that day. You can add, change, delete, move and swap shifts directly on the calendar, and the Roster creates or updates the [Shift Assignments](/hr/shift-assignment) for you. For how the shift records fit together, see [Shift Management](/hr/shift-management).

## Before you begin

- The [Shift Types](/hr/shift-type) you plan with exist. The color of each Shift Type is the color of its shifts on the Roster.
- The employees are Active and have a [Holiday List](/hr/holiday-list), so that their holidays and weekly offs show.
- You have the HR User or HR Manager role, or another role that can read Employee records and create Shift Assignments.

## Open the Roster

Open the **Shift &amp; Attendance** workspace and select **Roster**. The Roster opens in its own page at `/hr/roster` on your site, for example `https://yoursite.frappe.cloud/hr/roster`. It opens on the current month with your default company selected.

1. Use the arrows next to the month to move to the month you want, here December 2026.
2. Select the **Company**, here Nova Industries. The Roster shows nothing until a company is selected.
3. Narrow the list with **Department**, here Production - NID, or with **Branch**, **Designation**, **Shift Type** or **Shift Location**. The cross button clears all filters.
4. To see only some employees, select them in **Search Employee** at the top of the employee column.
  ![Roster month view for December 2026 with the Company and Department filters, the Search Employee field and Meera Kapoor's Evening Shift on Monday 7 December highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261104-roster-01-roster-month-view.png)

Only Active employees are listed. A shift card shows the Shift Type, its start and end time, and the [Shift Location](/hr/shift-location) if there is one. An Inactive shift has a dashed border. A blue cell is a holiday from the employee's Holiday List, marked WO for a weekly off or with the holiday's description. A pink cell shows the leave type of an approved [Leave Application](/hr/leave-application). A shift still shows on a holiday, as for Pooja on Saturday and Sunday above.



The **View** menu opens the lists of Shift Types, Shift Locations, Shift Assignments, Shift Schedules and Shift Schedule Assignments.

## Add a shift

1. Move the pointer over the employee's cell for the first day, here Siddharth Iyer on Monday 14 December, and select the **+** button. The **New Shift Assignment** dialog opens with the employee and the date filled in. You can also select **Create** &gt; **Shift Assignment** and fill in the employee yourself.
2. Select the **Shift Type**, here Day Shift, and optionally a **Shift Location**.
3. Set the **End Date**, here 18 December 2026. Keep **Status** as Active.
4. Select **Submit**.
  ![New Shift Assignment dialog for Siddharth Iyer with Shift Type Day Shift, Start Date 14/12/2026, End Date 18/12/2026 and the Submit button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261104-roster-02-new-shift.png)

The Roster creates and submits one Shift Assignment and shows it on each day it covers.



![Roster showing Siddharth Iyer's Day Shift from 09:00 to 18:00 on Monday 14 to Friday 18 December highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261104-roster-03-created-shift.png)

If the employee already has the same Shift Type, status and location ending the day before or starting the day after, the Roster extends that Shift Assignment instead of creating a new one. A shift that overlaps one the employee already has is refused with an error.

## Add a repeating shift

When the End Date is seven or more days after the Start Date, or empty, the dialog shows **Schedule Settings**. Select the days in **Repeat On Days** and the **Frequency**, for example Monday to Friday, Every 2 Weeks.



![New Shift Assignment dialog for Tanvi Jadhav with End Date 29/01/2027, and Schedule Settings with Repeat On Days Monday to Friday and Frequency Every 2 Weeks highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261104-roster-04-repeating-shift.png)

If you select every day with Every Week, the Roster creates one ordinary Shift Assignment. Otherwise it uses a [Shift Schedule](/hr/shift-schedule) with that Shift Type, days and frequency, creating one if none exists. It then creates a [Shift Schedule Assignment](/hr/shift-schedule-assignment) for the employee and the Shift Assignments from the Start Date.



With an End Date, the Shift Assignments are created up to that date and the Shift Schedule Assignment is left disabled. A range of more than 90 days is created in the background. Without an End Date, about 90 days are created and the Shift Schedule Assignment stays enabled, so Frappe HR keeps adding shifts.

## Change or delete a shift

Select a shift card to open its Shift Assignment. The dialog title shows the date you selected. You can change the **Status** between Active and Inactive and select **Update**. To change the dates or Shift Type, delete the shift and add it again.



Select **Delete** to choose what to remove:

| Option                      | What happens                                                                                                                                         |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shift for the selected date | Removes only that day. The Shift Assignment is ended the day before, and a new one is created from the day after for the rest of the original dates. |
| All Consecutive Shifts      | Cancels and deletes the whole Shift Assignment.                                                                                                      |
| Shift Schedule Assignment   | Shown only for a shift created from a schedule. Deletes the Shift Schedule Assignment and cancels and deletes all its Shift Assignments.             |


Select **Confirm** in the message that follows.



![Shift Assignment HR-SHA-26-11-00022 opened for 2026-12-09 with the Status field and the Delete options Shift for 2026-12-09 and All Consecutive Shifts highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261104-roster-05-shift-details.png)

## Move or swap a shift

Drag a shift card to another cell. Dropping it on an empty cell moves that one day: Neha's Evening Shift on Friday 11 December, dropped on Tanvi's cell for the same day, removes the day from Neha's Shift Assignment and creates a one-day Shift Assignment for Tanvi. Dropping it on another shift swaps the two shifts for those days. You cannot drop a shift on a cell that already has the same shift.



![Roster after the move with Neha Gokhale's empty cell on Friday 11 December and Tanvi Jadhav's Evening Shift on the same day highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261104-roster-06-moved-shift.png)

Shift Assignments created on the Roster work like any other. [Auto Attendance](/hr/auto-attendance) marks attendance against them from check-ins.

## Troubleshooting

### The Roster says "Please select a company."

The Company filter is empty, for example after the filters were cleared. Select a company to load the employees.

### An employee or a shift is missing

The Roster lists Active employees only, and shows submitted Shift Assignments that match the filters. Check the employee's status on the [Employee](/hr/employee) record, clear the Shift Type and Shift Location filters, and check that the Shift Assignment is submitted and not cancelled.

### A filter is missing from the top of the Roster

A filter appears only if your role can see the records it lists, such as Branch or Designation. Ask your System Manager for read access to that DocType.

## Frequently asked questions

### Does deleting a shift on the Roster delete the records?

The Roster cancels and deletes the Shift Assignments it removes, so they do not stay in the list as cancelled records. To keep a record, set its Status to Inactive instead.

### Why is a leave not shown?

The Roster shows only approved and submitted Leave Applications. Open or draft leave, and [Shift Requests](/hr/shift-request) waiting for approval, do not appear until they are approved.

## Related topics

- [Shift Assignment](/hr/shift-assignment)
- [Shift Type](/hr/shift-type)
- [Shift Schedule](/hr/shift-schedule)
- [Shift Schedule Assignment](/hr/shift-schedule-assignment)
- [Shift Assignment Tool](/hr/shift-assignment-tool)
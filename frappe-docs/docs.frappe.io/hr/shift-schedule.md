---
title: "Shift Schedule | Frappe HR Documentation"
description: "Define a repeating shift pattern in Frappe HR with a Shift Schedule: the shift type, the days of the week and how often it repeats, ready to assign to employees."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/shift-schedule"
updated: "2026-11-04"
---

From December 2026, the press line at the Nova Industries Pune branch runs an evening crew in alternate weeks. Four operators work the Evening Shift, 14:00 to 22:00, from Monday to Friday in one week, and their usual Day Shift in the next. Creating a separate [Shift Assignment](/hr/shift-assignment) for every evening week would mean a new record for each operator every two weeks.



A **Shift Schedule** describes the pattern once: which [Shift Type](/hr/shift-type), on which days of the week, and how often the week repeats. It does not put anyone on a shift by itself. You assign it to employees with a [Shift Schedule Assignment](/hr/shift-schedule-assignment) or the [Shift Assignment Tool](/hr/shift-assignment-tool), and Frappe HR then creates the Shift Assignments for the matching dates. For how schedules fit with the other shift records, see [Shift Management](/hr/shift-management).

## Before you begin

- The Shift Type exists, here Evening Shift.
- HR Users can create and save a Shift Schedule. Submitting it needs the HR Manager role.

## Create a Shift Schedule

1. Open the **Shift &amp; Attendance** workspace and select **Shift Schedule** under **Shift Setup**. Select **Add Shift Schedule**.
  ![Shift Schedule list with the Shift Schedule sidebar link and the Add Shift Schedule button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261104-shift-schedule-01-shift-schedule-list.png)
2. Enter a **Name** that describes the pattern, for example Evening Shift - Alternate Weeks. The name cannot be changed later without renaming the record.
3. Select the **Shift Type** and the **Frequency**, here Every 2 Weeks.
4. In **Repeat On Days**, add a row for each working day, here Monday to Friday. A day added twice is kept only once.
  ![New Shift Schedule with Name Evening Shift - Alternate Weeks, Shift Type Evening Shift, Frequency Every 2 Weeks and Repeat On Days Monday to Friday highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261104-shift-schedule-02-new-shift-schedule.png)
5. Select **Save**, then **Submit**. Submitting fixes the pattern, so every employee assigned to it follows the same days.

## How the frequency works

The frequency counts weeks from the start date of each employee's assignment. **Every Week** uses the selected days in every week. **Every 2 Weeks** uses them in one week and skips the next. **Every 3 Weeks** and **Every 4 Weeks** skip two or three weeks after each working week.



For an operator assigned from Monday, 30 November 2026, this schedule gives the Evening Shift from 30 November to 4 December, nothing from 7 to 11 December, and the Evening Shift again from 14 to 18 December. Days next to each other become one Shift Assignment, so each evening week is a single record from Monday to Friday. On the weeks in between, the operator works their Default Shift from the [Employee](/hr/employee) record.

## Assign the schedule

On the submitted schedule, **Shift Tools** offers the Shift Assignment Tool and the [Roster](/hr/roster). The **Shift Schedule Assignment** connection at the top of the form lists the employees who already follow this schedule.



![Submitted Shift Schedule Evening Shift - Alternate Weeks with the Shift Tools menu open and Shift Assignment Tool and Roster highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261104-shift-schedule-03-shift-tools-menu.png)

**Shift Assignment Tool** opens the tool with **Action** set to Assign Shift Schedule and this schedule selected. Enter the **Start Date**, optionally an **End Date** and a [Shift Location](/hr/shift-location), select the employees and then select **Assign Shift Schedule**. The tool creates one Shift Schedule Assignment for each employee.



![Shift Assignment Tool with Action Assign Shift Schedule and Shift Schedule Evening Shift - Alternate Weeks highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261104-shift-schedule-04-assignment-tool-with-schedule.png)

With an End Date, Shift Assignments are created up to that date and the schedule assignment stops. Without one, Frappe HR creates assignments for about 90 days ahead and adds more in an hourly background job, so the pattern continues until you disable the Shift Schedule Assignment. [Auto Attendance](/hr/auto-attendance) then marks [Attendance](/hr/attendance) against each created assignment as usual.

## Troubleshooting

### Shift Assignments stop after the first few months

The schedule was assigned with an End Date, which turns off the Shift Schedule Assignment once its shifts are created. Open the Shift Schedule Assignment, tick **Enabled** and save, so that the background job keeps creating assignments.

### Shift Assignments are created on the wrong weeks

Weeks are counted from the Start Date of the employee's schedule assignment, not from the calendar. Start the assignment on the first day of a working week, for example a Monday for a Monday to Friday pattern.

### The days or frequency of a submitted schedule must change

A submitted schedule cannot be edited. Create a new schedule with the new days or frequency, assign it from the date the change applies, and disable the employees' old Shift Schedule Assignments. Shift Assignments already created from the old schedule stay as they are.

## Frequently asked questions

### Why are there schedules with random names in the list?

When you add a repeating shift on the Roster, Frappe HR reuses a submitted schedule with the same shift type, frequency and days, or creates one with a generated name. You can use these schedules like any other.

### Can one schedule cover a full rotation between two shifts?

A schedule has one Shift Type. For a crew that alternates between Evening Shift and Day Shift, create a schedule for each shift and assign the second one with a start date one week later, or let the Default Shift cover the other weeks.

## Related topics

- [Shift Schedule Assignment](/hr/shift-schedule-assignment)
- [Shift Assignment Tool](/hr/shift-assignment-tool)
- [Shift Type](/hr/shift-type)
- [Shift Assignment](/hr/shift-assignment)
- [Roster](/hr/roster)
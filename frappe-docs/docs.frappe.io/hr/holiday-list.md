---
title: "Holiday List | Frappe HR Documentation"
description: "Create a Holiday List in Frappe HR with weekly offs, local public holidays by country and state, half days and optional holidays for the year."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/holiday-list"
updated: "2026-11-26"
---

The Nova Industries plant in Pune is closed on Sundays and on the public holidays of Maharashtra. On 20 March 2027, Nova Foundation Day, the plant works only half a day. HR makes one list for 2027 with all these days, so that leave and attendance count them correctly. The Chakan unit, which is also closed on Saturdays, gets its own list.



A **Holiday List** holds the dates in a period on which employees do not work. Frappe HR uses it to leave holidays out of leave days, to skip holidays in attendance and to count working days in the [Salary Slip](/hr/salary-slip). You link a list to a company or to employees with a [Holiday List Assignment](/hr/hr/leave-management/holiday-list-assignment).

## Before you begin

- You have the HR Manager role. HR Users can view holiday lists but cannot create them.

## Create a Holiday List

1. In the **Leaves** workspace, select **Holiday List** under **Holidays**, and select **Add Holiday List**. The list is also under **Organization** in the Setup workspace.
2. Enter the **Holiday List Name**, here Nova Pune 2027, and the **From Date** and **To Date**, here 1 January and 31 December 2027.
3. Expand **Add Weekly Holidays**, select the **Weekly Off** day, here Sunday, and select **Add to Holidays**. Every Sunday between the two dates is added. Select **Is Half Day** first if the weekly off is a half day.
  ![New Holiday List with the Holiday List link in the sidebar, Holiday List Name Nova Pune 2027 with From Date and To Date, and Weekly Off Sunday with Add to Holidays highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-holiday-list-01-new-holiday-list.png)
4. Expand **Add Local Holidays**, select the **Country**, here India, and optionally the **Subdivision**, here MH for Maharashtra. Select **Add to Holidays**.
  ![Add Local Holidays section with Country India, Subdivision MH and the Add to Holidays button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-holiday-list-02-add-local-holidays.png)
5. Add any other holiday with **Add row** in the **Holidays** table. Enter the **Date** and the **Description**, and select **Is Half Day** for a half day, here Nova Foundation Day. Save.
  ![Saved Holiday List Nova Pune 2027 with Total Holidays 72.5 and the row for 03-20-2027 Nova Foundation Day with Is Half Day selected highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-holiday-list-03-holidays-table.png)

Each half day counts as 0.5 in **Total Holidays**. The Nova Pune list has 52 Sundays, 20 public holidays and one half day, so the total is 72.5. Days that are already in the table are not added again, so a public holiday that falls on a Sunday stays one row.



The local holidays come from the open source holidays library. Holidays that follow the moon, such as Id-ul-Fitr, have (estimated) in the description, so check those dates when they are announced. If your country is not offered, add the holidays by hand. To start again, select **Clear Table**, which removes all rows.

## Create a list of optional holidays

Some companies let employees choose a few holidays from a longer list, for example a regional festival. Make a separate holiday list with only those dates, here Nova Optional Holidays 2027, and select it as the **Holiday List for Optional Leave** on the [Leave Period](/hr/leave-period). Employees then take these days with a [Leave Type](/hr/leave-type) that has **Leave for optional holiday** selected, and only on the dates in that list.

## Where the Holiday List is used

| Where                                                        | What the Holiday List does                                                                      |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Holiday List Assignment                                      | Links the list to a company, as the default for its employees, or to one employee, from a date. |
| [Leave Application](/hr/leave-application)                   | Holidays inside the leave are not counted, unless the leave type includes holidays.             |
| [Auto Attendance](/hr/auto-attendance)                       | Employees are not marked absent on holidays.                                                    |
| [Shift Type](/hr/shift-type)                                 | A holiday list on the shift is used only for auto attendance of that shift.                     |
| Leave Period                                                 | Holds the list of optional holidays.                                                            |
| [Compensatory Leave Request](/hr/compensatory-leave-request) | The work dates must be holidays in the employee's list.                                         |
| Workstation                                                  | In manufacturing, the days on which the workstation is closed.                                  |


Frappe HR does not use the **Default Holiday List** of the Company or the Holiday List field of the Employee. It uses Holiday List Assignments only.

## Troubleshooting

### The holiday on a date is not between From Date and To Date

A row in the Holidays table is outside the dates of the list. Correct the date of the row, or change the From Date or To Date of the list.

### Holiday Date added multiple times

Two rows have the same date. Delete one of them before you save.

### A holiday is still counted as a leave day

The [Leave Type](/hr/leave-type) has **Include holidays within leaves as leaves** selected, or the employee's assigned list does not have the date. Check the leave type and the [Holiday List Assignment](/hr/hr/leave-management/holiday-list-assignment) that applies on that date.

## Frequently asked questions

### Can I use one list for more than one year?

A list can cover any dates, but most companies make one list a year. For the next year, create a new list and a new Holiday List Assignment that starts on its first day. The old assignment stays for the dates before it.

### How do I give a different list to one branch?

Create a list for the [Branch](/hr/branch), here Nova Chakan 2027 with Saturday and Sunday off, and assign it to each [Employee](/hr/employee) of that branch with a Holiday List Assignment. An employee assignment takes priority over the company assignment.

## Related topics

- [Holiday List Assignment](/hr/hr/leave-management/holiday-list-assignment)
- [Leave Period](/hr/leave-period)
- [Leave Application](/hr/leave-application)
- [Where is the Holiday List field on the Employee form in v16?](/hr/organization-management/help-articles/where-is-the-holiday-list-field-on-the-employee-form-in-v16)
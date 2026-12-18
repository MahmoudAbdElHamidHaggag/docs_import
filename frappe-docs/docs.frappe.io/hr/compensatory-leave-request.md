---
title: "Compensatory Leave Request | Frappe HR Documentation"
description: "Give an employee a day off for working on a holiday in Frappe HR with a Compensatory Leave Request that adds the day to a leave allocation."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/compensatory-leave-request"
updated: "2026-11-27"
---

On Sunday 22 November 2026, Vikram Joshi came to the Nova Industries plant in Pune to finish the maintenance of the press line. Sunday is a holiday at the plant, and his attendance for that day is marked Present. Nova gives a day off in return, so Vikram raises a Compensatory Leave Request for the Sunday, and he gets one day of Compensatory Off to use by the end of December.



A **Compensatory Leave Request** gives an employee leave for days they worked on holidays. When it is submitted, Frappe HR adds the days to a [Leave Allocation](/hr/leave-allocation) of a compensatory [Leave Type](/hr/leave-type), and the employee takes them later with a [Leave Application](/hr/leave-application).

## Before you begin

- A leave type with **Is Compensatory** selected exists. Frappe HR creates Compensatory Off at install.
- The work dates are holidays in the employee's [Holiday List](/hr/holiday-list), through their [Holiday List Assignment](/hr/hr/leave-management/holiday-list-assignment).
- The employee's [Attendance](/hr/attendance) for each work date is submitted as Present, Work From Home or Half Day.
- An active [Leave Period](/hr/leave-period) of the company covers the day after the work.

## Create a Compensatory Leave Request

1. Type **Compensatory Leave Request** in the search bar and select **Add Compensatory Leave Request**. It is not in the Leaves workspace sidebar.
2. Select the [Employee](/hr/employee), here HR-EMP-00006 Vikram Joshi, and the **Leave Type**, here Compensatory Off. Only compensatory leave types are offered.
3. Enter the **Work From Date** and **Work End Date**, here both 22 November 2026. Select **Half Day** and the **Half Day Date** if the employee worked half a day.
4. Enter the **Reason**, and save and submit.
  ![New Compensatory Leave Request with Employee HR-EMP-00006 and Leave Type Compensatory Off highlighted, Work From Date and Work End Date 11-22-2026 with Half Day highlighted, and the Reason highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-compensatory-leave-request-01-new-compensatory-leave-request.png)

## What happens on submission

Frappe HR looks for a submitted allocation of the compensatory type that covers the day after the work. If one exists, the days are added to it. Otherwise it creates a new allocation from the day after the work to the end of the active leave period. Vikram got allocation HR-LAL-2026-00083 with one day, valid from 23 November to 31 December 2026.



![Leave Allocation of Vikram Joshi with the Compensatory Leave Request connection, Employee HR-EMP-00006, Leave Type Compensatory Off, From Date 11-23-2026, To Date 12-31-2026 and New Leaves Allocated 1 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-compensatory-leave-request-02-compensatory-allocation.png)

A half day adds 0.5. If you cancel the request, the days are taken back from the allocation with a reverse [Leave Ledger Entry](/hr/leave-ledger-entry). Unused compensatory days lapse at the end of the allocation, unless the leave type carries them forward.

## Troubleshooting

### A date is not a holiday, or the days are not valid holidays

At least one work date is a working day in the employee's holiday list. Check the dates, and check which holiday list applies to the employee on those days.

### You are not present all days between compensatory leave request days

Attendance is missing, or not submitted, for at least one work date. Mark and submit the attendance first, for example with the [Employee Attendance Tool](/hr/employee-attendance-tool).

### You were only present for Half Day

The attendance for that date is Half Day. Select Half Day on the request with that date as the Half Day Date.

### No Leave Period Found

The company has no active leave period that covers the day after the work. Create the leave period, or select Is Active on it.

## Frequently asked questions

### Does the request use the company's default holiday list?

The holidays come from the holiday list assigned to the employee on the work dates, or to the company when the employee has none. The Default Holiday List field of the Company is not used.

### Can one request cover several days?

The Work From Date and Work End Date can cover a range, as long as every day in it is a holiday with attendance. For holidays on separate dates, raise one request for each.

## Related topics

- [Leave Type](/hr/leave-type)
- [Leave Allocation](/hr/leave-allocation)
- [Leave Application](/hr/leave-application)
- [Leave allocation after Compensatory Leave Request](/hr/leave-allocation-after-compensatory-leave-request)
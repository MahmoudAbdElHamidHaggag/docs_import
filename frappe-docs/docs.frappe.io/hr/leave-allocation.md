---
title: "Leave Allocation | Frappe HR Documentation"
description: "Allocate leave to an employee in Frappe HR for a period, carry forward unused leave, follow the earned leave schedule and fix allocation errors."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leave-allocation"
updated: "2026-11-27"
---

Riya Kale joined Nova Industries in Pune as an apprentice on 1 December 2026. Her 2027 leave comes from the Nova Staff 2027 [Leave Policy](/hr/leave-policy), but she has nothing for December. HR gives her one day of Sick Leave for 1 to 31 December 2026 with a single Leave Allocation.



A **Leave Allocation** holds the number of days of one [Leave Type](/hr/leave-type) that an employee can take between two dates. Most allocations are created for you by a [Leave Policy Assignment](/hr/leave-policy-assignment) or the [Leave Control Panel](/hr/leave-control-panel). Create one by hand for a one-off case like Riya's. Each allocation adds the days to the employee's balance through a [Leave Ledger Entry](/hr/leave-ledger-entry).

## Before you begin

- The leave type exists and is not a leave without pay type, which needs no allocation.
- You have the HR User or HR Manager role.

## Create a Leave Allocation

1. In the **Leaves** workspace, select **Leave Allocation** under **Leave Allocations**, and select **Add Leave Allocation**.
2. Select the **Employee**, here HR-EMP-00021 Riya Kale.
3. Select the **Leave Type**, here Sick Leave, and the **From Date** and **To Date**, here 1 and 31 December 2026.
4. Enter the **New Leaves Allocated**, here 1. Select **Add unused leaves from previous allocations** to carry forward the last balance; the carried days show as **Unused leaves**, and **Total Leaves Allocated** is the sum.
  ![New Leave Allocation with the Leave Allocation link in the sidebar, Employee HR-EMP-00021, Leave Type Sick Leave from 12-01-2026 to 12-31-2026, and New Leaves Allocated 1 with Total Leaves Allocated 1 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-allocation-01-new-leave-allocation.png)
5. Save and submit.

After submission, **View Ledger** opens the [Leave Ledger](/hr/leave-ledger-report) report for the allocation, and **View Leave Balance** opens the employee's balance. The connections list the leave applications, [Leave Encashment](/hr/leave-encashment) records and adjustments made against the allocation. A [Compensatory Leave Request](/hr/compensatory-leave-request) also creates or adds to an allocation.

## Change a submitted allocation

You can change **New Leaves Allocated** on a submitted allocation and update it. The total cannot go below the leave already approved in the period, unless the leave type allows a negative balance. For earned leave allocations created from a policy, this field cannot be changed.



On a current allocation, the **Actions** menu also has **Adjust Allocation**, which records the change as a [Leave Adjustment](/hr/hr/leave-management/leave-adjustment) with a reason, and **Expire Allocation**, which ends the unused balance today.

## Follow the earned leave schedule

For an earned leave type, the allocation has an **Earned Leave Schedule** table with the date and days of each future allocation. Aditi Sharma's 2027 Annual Leave starts at 0 and gets 1.5 days on the last day of each month.



![Earned Leave Schedule table on Aditi Sharma's Annual Leave allocation with 12 rows from 01-31-2027 to 12-31-2027 of 1.5 leaves each highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-allocation-02-earned-leave-schedule.png)

The daily job marks each row as allocated. If a run fails, the date shows in red, and a **Retry Failed Allocations** button appears for users who can edit the allocation. See [Earned Leaves](/hr/earned-leaves) for how the days are worked out.

## Troubleshooting

### Leave cannot be allocated before a date, as leave balance has already been carry-forwarded

A later allocation of the same type already carries the balance forward. For Riya, her 2027 Casual Leave carries forward, so a December 2026 Casual Leave allocation was refused. Cancel the later allocation first, or use a leave type that does not carry forward.

### Leave type is already allocated for the employee for the period

The employee has a submitted allocation of the same type with overlapping dates. Change the dates, or adjust the existing allocation instead.

### Total Leaves Allocated are more than the number of days in the allocation period

The days are more than the calendar days between the dates. Shorten the number, or select Allow Over Allocation on the leave type.

### Leave Type cannot be allocated since it is leave without pay

Leave without pay needs no allocation. Employees can apply for it directly in a [Leave Application](/hr/leave-application).

## Frequently asked questions

### How do I add a few days to an earned leave allocation?

Use Actions and then Adjust Allocation. The older Allocate Leaves action for manual earned leave is no longer on the form; the earned leave schedule and Retry Failed Allocations replace it.

### What does Expired mean on an allocation?

The unused days were expired, either at the end of the period, with Expire Allocation, or because the next allocation of the same type was created with carry forward. The ledger expiry is dated on the last day of the allocation, or on the day you selected Expire Allocation.

## Related topics

- [Leave Policy Assignment](/hr/leave-policy-assignment)
- [Leave Control Panel](/hr/leave-control-panel)
- [Leave Application](/hr/leave-application)
- [Leave Adjustment](/hr/hr/leave-management/leave-adjustment)
- [Leave Ledger Entry](/hr/leave-ledger-entry)
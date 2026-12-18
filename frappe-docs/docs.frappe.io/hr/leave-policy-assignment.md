---
title: "Leave Policy Assignment | Frappe HR Documentation"
description: "Assign a leave policy to an employee in Frappe HR for a leave period, from the joining date or custom dates, and create their leave allocations."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leave-policy-assignment"
updated: "2026-11-26"
---

Aditi Sharma joined Nova Industries in Pune on 1 December 2026 as an engineer. HR wants her 2027 leave ready before the year starts, so they give her the Nova Staff 2027 policy for the 2027 leave year. Frappe HR then creates her Annual Leave, Casual Leave, Sick Leave and Optional Holiday allocations.



A **Leave Policy Assignment** gives a submitted [Leave Policy](/hr/leave-policy) to one employee for a range of dates. When you submit it, Frappe HR creates a [Leave Allocation](/hr/leave-allocation) for each leave type in the policy. To assign a policy to many employees at once, use the [Leave Control Panel](/hr/leave-control-panel).

## Before you begin

- The Leave Policy is submitted, here Nova Staff 2027.
- To base the dates on a leave year, an active [Leave Period](/hr/leave-period) of the employee's company exists, here 1 January to 31 December 2027.
- You have the HR User or HR Manager role.

## Create a Leave Policy Assignment

1. In the **Leaves** workspace, select **Leave Policy Assignment** under **Leave Allocations**, and select **Add Leave Policy Assignment**.
2. Select the **Employee**, here HR-EMP-00020 Aditi Sharma, and the **Leave Policy**, here Nova Staff 2027.
3. Select how the dates are set in **Assignment based on**, here Leave Period, and select the **Leave Period**. The **Effective From** and **Effective To** dates are filled in.
4. Select **Add unused leaves from previous allocations** to carry forward the balance of the last allocation.
  ![New Leave Policy Assignment with the sidebar link, Employee HR-EMP-00020 Aditi Sharma, Leave Policy Nova Staff 2027, Assignment based on Leave Period, Leave Period HR-LPR-2026-00001, Effective From 01-01-2027, Effective To 12-31-2027 and Add unused leaves from previous allocations highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-policy-assignment-01-new-leave-policy-assignment.png)
5. Save and submit.

| Assignment based on | Effective dates                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Leave Period        | The From Date and To Date of the selected period.                                                                               |
| Joining Date        | From the employee's date of joining. If you leave Effective To empty, it is set to the end of the month one year after joining. |
| Empty               | You enter Effective From and Effective To yourself.                                                                             |


You can also start from the [Employee](/hr/employee). On an Active employee, select **Create Assignments** and then **Leave Policy**, which opens these fields in a dialog with the employee filled in.

## Check the allocations

After submission, **Leaves Allocated** is selected on the assignment, and the allocations are listed in the Leave Allocation list. For Aditi, Frappe HR created four allocations for 2027: Annual Leave with 0 days, because it is earned each month as described in [Earned Leaves](/hr/earned-leaves), Casual Leave with 8, Sick Leave with 6 and Optional Holiday with 2.



![Leave Allocation list filtered by the assignment with the four submitted allocations of Aditi Sharma for Optional Holiday, Sick Leave, Casual Leave and Annual Leave highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-policy-assignment-02-leave-allocations-created.png)

The carry forward option applies only to a [Leave Type](/hr/leave-type) that has Carry Forward selected. Here it was applied to Annual Leave and Casual Leave, and a message lists the other types. A joiner in the middle of the dates gets a share of each yearly number, and earned leave for months that have already passed is added at once.

## Assign a policy to many employees

In the Leave Policy Assignment list, select **Bulk Leave Policy Assignment**. It opens the Leave Control Panel, where you filter employees by [Branch](/hr/branch), [Department](/hr/department) and other fields, and create an assignment for each of them in one step.

## Troubleshooting

### Leave Policy Assignment Overlap

The employee already has a submitted assignment whose dates overlap the new one. Change the dates, or cancel the old assignment and its allocations first.

### The last year's allocation shows as Expired after the new assignment

When an allocation is created with carry forward, the previous allocation of the same leave type is marked expired at once. Its unused days are moved to the new allocation, and the expiry in the [Leave Ledger Entry](/hr/leave-ledger-entry) is dated on the last day of the old allocation, so the employee can still use the old balance until then. An expired allocation no longer offers Adjust Allocation for a [Leave Adjustment](/hr/hr/leave-management/leave-adjustment).

### A leave type of the policy has no allocation

The type is leave without pay, which needs no allocation, or its days came to 0 and it was skipped. The comments on the assignment name the skipped types.

## Frequently asked questions

### How do I change a submitted assignment?

Cancel the allocations it created, then cancel the assignment, amend it and submit again. The help article [How to edit a submitted Leave Policy or Leave Policy Assignment?](/hr/leave-management/help-articles/how-do-i-edit-a-leave-policy-or-leave-policy-assignment-after-submitting-it) has the steps.

### Why does the Leave Period list show no periods?

Only active periods of the employee's company are offered. Select the employee first, and check that the period has Is Active selected.

## Related topics

- [Leave Policy](/hr/leave-policy)
- [Leave Control Panel](/hr/leave-control-panel)
- [Leave Allocation](/hr/leave-allocation)
- [Earned Leaves](/hr/earned-leaves)
- [Leave Policy Assignment and Allocation](/hr/leave-management/help-articles/leave-policy-assignment-and-allocation)
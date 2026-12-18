---
title: "Leave Policy | Frappe HR Documentation"
description: "Create a Leave Policy in Frappe HR with the yearly days for each leave type, submit it, and assign it to employees to allocate their leave."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leave-policy"
updated: "2026-11-26"
---

In 2027, every staff member of Nova Industries in Pune gets 18 days of Annual Leave, 8 days of Casual Leave, 6 days of Sick Leave and 2 optional holidays. HR writes these numbers down once, in a policy called Nova Staff 2027, and then gives the policy to all Pune employees instead of entering the days for each of them.



A **Leave Policy** lists the leave types that a group of employees gets and the number of days a year for each. A policy does not give leave by itself. Leave is allocated when you assign the policy to employees with a [Leave Policy Assignment](/hr/leave-policy-assignment) or the [Leave Control Panel](/hr/leave-control-panel).

## Before you begin

- The [Leave Types](/hr/leave-type) exist, here Annual Leave, Casual Leave, Sick Leave and Optional Holiday.
- You have the HR User or HR Manager role.

## Create a Leave Policy

1. In the **Leaves** workspace, select **Leave Policy** under **Leave Setup**, and select **Add Leave Policy**.
2. Enter the **Leave Policy Name**, here Nova Staff 2027.
3. In **Leave Policy Details**, add a row for each leave type with its **Annual Allocation**, here Annual Leave 18, Casual Leave 8, Sick Leave 6 and Optional Holiday 2.
  ![New Leave Policy with the Leave Policy link under Leave Setup, Leave Policy Name Nova Staff 2027 and the Leave Policy Details table with Annual Leave 18, Casual Leave 8, Sick Leave 6 and Optional Holiday 2 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-policy-01-new-leave-policy.png)
4. Save and submit. Only submitted policies can be assigned.

The Annual Allocation of a row cannot be more than the **Maximum Leave Allocation Allowed per Leave Period** of its leave type. The name of the policy can be changed after it is submitted, but the rows cannot.

## How the policy becomes leave

When a policy is assigned to an employee, Frappe HR creates one [Leave Allocation](/hr/leave-allocation) for each row, for the dates of the assignment. The number of days depends on the leave type and the employee.

| Case                                                     | Days allocated                                                                                                                                                                                                                |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Employee joined on or before the start of the assignment | The full Annual Allocation.                                                                                                                                                                                                   |
| Employee joins during the assignment                     | A share of the Annual Allocation for the days from joining to the end, rounded. A new joiner on 1 July gets about half.                                                                                                       |
| Earned leave type, such as Annual Leave                  | 0 when assigned before the period starts. The days are then added at the frequency set on the leave type. If assigned later, the days of the months already passed are added at once. See [Earned Leaves](/hr/earned-leaves). |
| Compensatory leave type                                  | 0. Days are added by each approved [Compensatory Leave Request](/hr/compensatory-leave-request).                                                                                                                              |
| Leave without pay type                                   | No allocation is created, because it needs none.                                                                                                                                                                              |


A row that would get 0 days, and is not earned leave and does not allow a negative balance, is skipped. A comment on the assignment says which leave type was skipped.

## Change a submitted policy

To change the days, cancel the policy, amend it and submit the amended copy. A policy that has submitted assignments cannot be cancelled until those assignments, and the allocations they created, are cancelled. For a new year it is often simpler to create a new policy, here Nova Staff 2028. The help article [How to edit a submitted Leave Policy or Leave Policy Assignment?](/hr/leave-management/help-articles/how-do-i-edit-a-leave-policy-or-leave-policy-assignment-after-submitting-it) has the steps.

## Troubleshooting

### Maximum leave allowed in the leave type is

A row has more days than the leave type allows in a period. Lower the Annual Allocation, or raise the maximum on the leave type.

### The policy is not offered in a Leave Policy Assignment

The policy is still a draft or was cancelled. Submit the policy, or submit its amended copy.

## Frequently asked questions

### Can I give different policies to different groups?

Create one policy for each group, for example one for staff and one for apprentices, and assign each to its group in the Leave Control Panel. Use its filters, such as [Employment Type](/hr/employment-type) or [Branch](/hr/branch), to pick the group.

### Does a policy belong to a company?

A policy has no company, so all companies on the site can use it. The [Leave Period](/hr/leave-period) and the employees you assign it to decide where it applies.

## Related topics

- [Leave Type](/hr/leave-type)
- [Leave Policy Assignment](/hr/leave-policy-assignment)
- [Leave Control Panel](/hr/leave-control-panel)
- [Leave Allocation](/hr/leave-allocation)
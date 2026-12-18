---
title: "Leave Control Panel | Frappe HR Documentation"
description: "Use the Leave Control Panel in Frappe HR to assign a leave policy or allocate a leave type to many employees at once, filtered by branch or department."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leave-control-panel"
updated: "2026-11-26"
---

Nova Industries has 19 employees in Pune who still need their 2027 leave. Aditi Sharma already has hers, and Karan Malhotra works at the Chakan branch. Rather than create 19 assignments one by one, HR opens the Leave Control Panel, filters the Pune branch, and gives the Nova Staff 2027 policy to all of them in one step.



The **Leave Control Panel** allocates leave to many employees at once. It can assign a [Leave Policy](/hr/leave-policy), which creates a [Leave Policy Assignment](/hr/leave-policy-assignment) for each employee, or it can allocate a number of days of one [Leave Type](/hr/leave-type), which creates a [Leave Allocation](/hr/leave-allocation) for each employee.

## Before you begin

- The Leave Policy is submitted, here Nova Staff 2027, or the Leave Type exists.
- To use a leave year, an active [Leave Period](/hr/leave-period) of the company exists, here 1 January to 31 December 2027.
- You have the HR User or HR Manager role.

## Set the leave details

1. In the **Leaves** workspace, select **Leave Control Panel** under **Leave Allocations**.
2. Select **Dates Based On**, here Leave Period, and the **Company**, here Nova Industries. The latest active **Leave Period** of the company is filled in, with its **From Date** and **To Date**.
3. Keep **Allocate Based On Leave Policy** selected and select the **Leave Policy**, here Nova Staff 2027.
4. Keep **Carry Forward** selected to add the unused leave of the previous allocation, or clear it.
  ![Leave Control Panel with the sidebar link, Dates Based On Leave Period, Leave Period HR-LPR-2026-00001, Company Nova Industries, dates 01-01-2027 to 12-31-2027, Leave Policy Nova Staff 2027, Allocate Based On Leave Policy and Carry Forward highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-control-panel-01-set-leave-details.png)

| Dates Based On | Dates used                                                     |
| -------------- | -------------------------------------------------------------- |
| Leave Period   | The dates of the selected period.                              |
| Joining Date   | From each employee's date of joining to the To Date you enter. |
| Custom Range   | The From Date and To Date you enter.                           |


To give a number of days of one leave type instead of a policy, clear **Allocate Based On Leave Policy**. Select the **Leave Type** and enter **New Leaves Allocated (In Days)**. The panel then creates a Leave Allocation for each employee, without a policy assignment.

## Select the employees and allocate

1. Expand **Quick Filters** and narrow the list by [Branch](/hr/branch), [Department](/hr/department), [Designation](/hr/designation), [Employment Type](/hr/employment-type) or [Employee Grade](/hr/employee-grade), here Branch Pune. Use **Advanced Filters** for any other Employee field.
2. In **Select Employees**, select the employees, or select all with the check box in the header.
3. Select **Allocate Leave** and confirm. Here the panel asks to allocate leave to 19 employees.
  ![Quick Filters with Branch Pune, the Select Employees table with the Pune employees selected, and the Allocate Leave button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-control-panel-02-select-employees.png)

The list shows only Active employees of the company who match the filters and have no submitted allocation for these dates of the leave types in the policy. Employees who already have leave for the period, like Aditi, are left out, so running the panel again does not allocate twice.



When the allocation is done, a message shows the documents that were created and any employees that failed. The new assignments are in the Leave Policy Assignment list, filtered here by the policy Nova Staff 2027.



![Leave Policy Assignment list filtered by Nova Staff 2027 with 20 submitted assignments, and the first rows for Aarav Mehta, Kavya Rao and other Pune employees highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-control-panel-03-assignments-created.png)

## Troubleshooting

### An employee is not in the Select Employees list

The employee is not Active, belongs to another company, does not match a filter, or already has a submitted allocation for these dates. Check the [Employee](/hr/employee) and the Leave Allocation list.

### An employee failed during allocation

The assignment for that employee could not be submitted, for example because of an overlapping assignment. The reason is saved in the Error Log. Fix it and allocate again for that employee.

### Last year's allocation shows as Expired after the panel ran

With Carry Forward selected, each new allocation marks the previous allocation of its leave type as expired at once, and moves its unused days into the new one. The expiry is dated on the last day of the old allocation, so employees can still use the old balance until then. The old allocation no longer offers Adjust Allocation, so create any [Leave Adjustment](/hr/hr/leave-management/leave-adjustment) for it from the Leave Adjustment list.

## Frequently asked questions

### Can I allocate leave for past dates?

The panel accepts past dates. Before you allocate for a past period, check that the employees have no [Leave Application](/hr/leave-application) or allocation in those dates that the new leave would affect.

### Where do I find the panel from the Leave Policy Assignment list?

The list has a **Bulk Leave Policy Assignment** button, which opens this panel.

## Related topics

- [Leave Policy Assignment](/hr/leave-policy-assignment)
- [Leave Policy](/hr/leave-policy)
- [Leave Period](/hr/leave-period)
- [Leave Allocation](/hr/leave-allocation)
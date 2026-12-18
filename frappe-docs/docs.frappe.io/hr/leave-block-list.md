---
title: "Leave Block List | Frappe HR Documentation"
description: "Block leave on busy dates in Frappe HR with a Leave Block List for a company or department, and choose who can still approve leave on those days."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leave-block-list"
updated: "2026-11-27"
---

From 14 to 16 December 2026, the Production department of Nova Industries counts every part and tool at the Pune plant for its yearly stock audit. HR does not want leave approved on those days, as part of its [Leaves](/hr/leaves) setup for the year. Only the plant manager, Avery Stone, may still approve leave there in an emergency.



A **Leave Block List** is a set of dates on which leave should not be approved. It applies to a whole company or to the departments that use it, and it can be limited to one [Leave Type](/hr/leave-type). Employees can still apply for those dates, but a [Leave Application](/hr/leave-application) that includes them can be approved only by the users you allow.

## Before you begin

- You have the HR User or HR Manager role.
- For a department list, the [Department](/hr/department) exists, here Production - NID.

## Create a Leave Block List

1. In the **Leaves** workspace, select **Leave Block List** under **Leave Setup**, and select **Add Leave Block List**.
2. Enter the **Leave Block List Name**, here Nova Pune Stock Audit, and select the **Company**, here Nova Industries.
3. Optionally, select a **Leave Type** to block only that type. Leave it empty to block all types.
4. Select **Applies to Company** to block the dates for all employees of the company. Leave it cleared to use the list only in the departments where you select it.
5. In **Leave Block List Dates**, add each **Block Date** with a **Reason**, here 14 to 16 December 2026 for the annual stock audit.
6. In **Leave Block List Allowed**, add the users who may approve leave on these dates, here [avery.stone@nova.example](mailto:avery.stone@nova.example). Save.
  ![New Leave Block List with the Leave Block List link under Leave Setup, Name Nova Pune Stock Audit, Company Nova Industries, Leave Type empty and Applies to Company cleared, the Leave Block List Dates table with 14, 15 and 16 December 2026, and the Leave Block List Allowed table with avery.stone@nova.example highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-block-list-01-new-leave-block-list.png)

To block a weekday over a long range, select **Add Day-wise Dates**. In the dialog, enter the **Start Date** and **End Date**, select the days of the week and the **Reason**, and select **Add**. Every matching date that is not already in the table is added.

## Apply the list to a department

If Applies to Company is cleared, open the department and select the list in its **Leave Block List** field. Here Production - NID uses Nova Pune Stock Audit. A department can have one block list, and a company-wide list applies on top of it.

## What happens on blocked dates

| Action                                                 | Result                                                                                                                             |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Employee saves a leave application with a blocked date | The application is saved, with the warning Leave application contains following block dates, and each blocked date and its reason. |
| Approver sets the status to Approved                   | Refused with You are not authorized to approve leaves on Block Dates.                                                              |
| An allowed user approves                               | The application is approved as usual.                                                                                              |
| Approver rejects                                       | Rejecting is always possible.                                                                                                      |


A list limited to a leave type affects only applications of that type. When Karan Malhotra of Production applied for Casual Leave on 15 December 2026, the warning listed 15 December with the reason Annual stock audit at the Pune plant.

## Troubleshooting

### Date is repeated

The same date appears twice in Leave Block List Dates. Delete one of the rows.

### Leave on a blocked date was approved

The approver is an allowed user of the list, the list is limited to another leave type, or the employee's department does not use the list. Check the allowed users, the leave type and the [Employee](/hr/employee)'s department.

## Frequently asked questions

### Does a block list stop employees from applying?

Employees can still save an application, and they see a warning with the blocked dates. The block takes effect when someone tries to approve it. It does not change the employee's [Leave Allocation](/hr/leave-allocation).

### Is a block list the same as a holiday?

A block list marks busy working days on which leave is not approved. Days off for everyone belong in the [Holiday List](/hr/holiday-list), which also leaves them out of leave days.

## Related topics

- [Leave Application](/hr/leave-application)
- [Department](/hr/department)
- [Holiday List](/hr/holiday-list)
- [Leaves](/hr/leaves)
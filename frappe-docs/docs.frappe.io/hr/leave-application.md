---
title: "Leave Application | Frappe HR Documentation"
description: "Apply for leave in Frappe HR, check the balance, route the request to the leave approver, and approve or reject it with the rules that apply."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leave-application"
updated: "2026-11-27"
---

Karan Malhotra, an engineer at Nova Industries, needs 7 and 8 December 2026 off for his sister's wedding in Nashik. He works at the Chakan unit, which reports to the Pune plant, and has 10 days of Casual Leave for 2026. He applies for the two days, and his leave approver, plant manager Avery Stone, approves the request.



A **Leave Application** is an employee's request for leave of one [Leave Type](/hr/leave-type) between two dates. When it is approved and submitted, the days are taken from the employee's [Leave Allocation](/hr/leave-allocation), and [Attendance](/hr/attendance) for those days is marked On Leave.

## Before you begin

- The employee has a submitted allocation of the leave type for the dates. Leave without pay types need none.
- A holiday list applies to the employee on those dates through a [Holiday List Assignment](/hr/hr/leave-management/holiday-list-assignment).
- A leave approver is set on the [Employee](/hr/employee), or in the leave approvers of their [Department](/hr/department).

## Apply for leave

1. In the **Leaves** workspace, select **Leave Application**, and select **Add Leave Application**. Employees can also apply from the Frappe HR mobile app.
2. Select the **Employee**, here HR-EMP-00016 Karan Malhotra. The **Allocated Leaves** table shows each leave type with the total allocated, expired, used, pending approval and available days.
3. Select the **Leave Type**, here Casual Leave. Only types with an allocation on these dates, and leave without pay types, are offered.
  ![New Leave Application with the Leave Application link in the sidebar, the Allocated Leaves table showing Casual Leave with 10 total and 10 available, and Employee HR-EMP-00016 with Leave Type Casual Leave highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-application-01-new-leave-application.png)
4. Enter the **From Date** and **To Date**, here 7 and 8 December 2026, and the **Reason**. Select **Half Day** for a half day, and pick the **Half Day Date** if the leave is longer than one day.
5. Check **Total Leave Days**, here 2, which counts working days in the [Holiday List](/hr/holiday-list), and **Leave Balance Before Application**, here 10. Holidays inside the leave are not counted, unless the leave type counts them.
6. Check the **Leave Approver**, here Avery Stone, which is filled in from the employee or the department. Keep **Follow via Email** selected to send emails, and save.
  ![Dates and Reason section with From Date 12-07-2026, To Date 12-08-2026 and Total Leave Days 2 highlighted, Leave Balance Before Application 10 highlighted, and Leave Approver Avery Stone highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-application-02-dates-and-approver.png)

The application is saved with the status Open, and the leave approver gets the Leave Application Pending Approval email. If the approver cannot open leave applications, the document is shared with them with permission to submit it.

## Approve or reject the application

1. The leave approver, or a user with the Leave Approver, HR User or HR Manager role, opens the application and sets the **Status** to Approved or Rejected.
2. The approver submits it. Only Approved and Rejected applications can be submitted.

On submission of an approved application, the days are deducted in the leave ledger and an Attendance record with the status On Leave is created for each day, here two. The employee gets the Leave Application Status Update email. **View Ledger** shows the ledger entry.



![Submitted Leave Application of Karan Malhotra with the Approved status, the View Ledger button and the Attendance connection with 2 records highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-application-03-approved-application.png)

The emails come from the Notifications Leave Application Pending Approval, Leave Application Status Update and Leave Application Cancelled. Change their text in the Notification list. To cancel approved leave, cancel the application; its ledger entry and attendance are reversed.

## Who approves leave

The Leave Approver of the Employee comes first. If it is empty, the first approver in the Leave Approvers table of the employee's department is used. Settings under **Leave Settings** in [HR Settings](/hr/hr-settings) control the rest:

| Setting                                                       | What it does                                                                                     |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Leave Approver Mandatory In Leave Application                 | An application cannot be saved without a leave approver.                                         |
| Prevent self approval for leaves even if user has permissions | An approver cannot approve their own leave.                                                      |
| Restrict Backdated Leave Application                          | Only users with the Role Allowed to Create Backdated Leave Application can apply for past dates. |


## Rules that apply to leave dates

| Rule                                     | What happens                                                                                                                                                    |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Allocation period                        | The dates must fall inside one allocation. Across two allocations, or outside any, the application is stopped, unless the leave type allows a negative balance. |
| Carry forward                            | Leave cannot be applied for or cancelled before a later allocation that has already carried the balance forward.                                                |
| Balance                                  | Without enough balance the application is stopped, unless the leave type allows a negative balance, which only warns.                                           |
| [Leave Block List](/hr/leave-block-list) | Saving shows a warning with the blocked dates. Approving is refused, unless the approver is an allowed user of the list.                                        |
| Attendance                               | Days already marked Present or Work From Home cannot be applied for.                                                                                            |
| Salary processed                         | For a leave without pay type, the dates cannot fall in a submitted [Salary Slip](/hr/salary-slip) period.                                                       |
| Leave type limits                        | Maximum Consecutive Leaves, Allow Leave Application After and optional holiday rules of the leave type apply.                                                   |


## Troubleshooting

### Application period cannot be across two allocation records

The dates start in one allocation and end in another. Split the leave into one application for each allocation.

### You are not authorized to approve leaves on Block Dates

The dates include a blocked day, and the approver is not an allowed user of the block list. Ask an allowed user to approve, or change the dates.

### Insufficient leave balance for Leave Type

The available days are fewer than the total leave days. Reduce the days, choose another leave type, or ask HR to adjust the allocation.

### The day(s) on which you are applying for leave are holidays

All selected days are holidays in the employee's holiday list. No leave is needed for those days.

## Frequently asked questions

### Can employees create their own leave applications?

Employees with the Employee role can create applications for themselves, and the leave approver gets access through sharing. To limit users to their own records, set the Employee as a user permission for each user.

### Where do I see who is on leave?

The Leave Application list has a calendar view, and the Leaves workspace shows the number of employees on leave today. The [Leave Ledger](/hr/leave-ledger-report) report lists every deduction.

## Related topics

- [Leave Allocation](/hr/leave-allocation)
- [Leave Block List](/hr/leave-block-list)
- [Compensatory Leave Request](/hr/compensatory-leave-request)
- [Why is the Leave Type list empty in a Leave Application?](/hr/leave-management/help-articles/why-is-the-leave-type-list-empty-in-my-leave-application)
- [How do I stop approvers from approving their own leave?](/hr/leave-management/help-articles/how-do-i-stop-approvers-from-approving-their-own-leave)
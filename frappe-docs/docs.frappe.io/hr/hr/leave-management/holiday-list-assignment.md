---
title: "Holiday List Assignment | Frappe HR Documentation"
description: "Assign a holiday list to a company or an employee from a date in Frappe HR, keep the history of changes, and fix the No Holiday List was found error."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/hr/leave-management/holiday-list-assignment"
updated: "2026-11-26"
---

From 1 January 2027, the employees of Nova Industries follow the Nova Pune 2027 holiday list. Karan Malhotra works at the Chakan [Branch](/hr/branch), which is also closed on Saturdays, so he follows Nova Chakan 2027 instead. HR assigns the Pune list to the whole company once, and the Chakan list to Karan only.



A **Holiday List Assignment** links a [Holiday List](/hr/holiday-list) to a company or to an employee from a start date. Frappe HR reads the holidays of an employee from these assignments, for example in a [Leave Application](/hr/leave-application), in [Attendance](/hr/attendance) and in the [Salary Slip](/hr/salary-slip). Because each change is a new assignment with its own date, the history of an employee's holiday lists is kept.

## Before you begin

- The holiday list exists and covers the dates you want, here Nova Pune 2027 and Nova Chakan 2027.
- You have the HR Manager role.

## Assign a holiday list to a company

A company assignment applies to every employee of the company who has no assignment of their own.

1. In the **Leaves** workspace, select **Holiday List Assignment** under **Holidays**, and select **Add Holiday List Assignment**.
2. Set **Applicable For** to Company and select the **Company**, here Nova Industries.
3. Select the **Holiday List**, here Nova Pune 2027. **Holiday List Start** and **Holiday List End** show its dates, and **Assignment Starts From** is set to the start date.
  ![New Holiday List Assignment with the sidebar link, Applicable For Company, Company Nova Industries, Holiday List Nova Pune 2027 and Assignment Starts From 01-01-2027 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-holiday-list-assignment-01-company-assignment.png)
4. Change **Assignment Starts From** if the list applies from a later date. The date must be between the start and end of the list.
5. Save and submit.

## Assign a holiday list to an employee

Do this when one employee follows a different list from the company, here Karan Malhotra at Chakan.

1. Create a Holiday List Assignment and set **Applicable For** to Employee.
2. Select the **Employee**. The **Employee Name** and **Employee Company** are filled in.
3. Select the **Holiday List**, here Nova Chakan 2027, check **Assignment Starts From**, and save and submit.
  ![Submitted Holiday List Assignment with Applicable For Employee, Employee HR-EMP-00016 Karan Malhotra, Holiday List Nova Chakan 2027 and Assignment Starts From 01-01-2027 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-holiday-list-assignment-02-employee-assignment.png)

You can also start from the [Employee](/hr/employee). On an Active employee, select **Create Assignments** and then **Holiday List**, which opens the same fields in a dialog with the employee filled in.

## How Frappe HR finds an employee's holiday list

For a date, Frappe HR looks at the submitted assignments in this order:

1. The employee's own assignments. The one with the latest Assignment Starts From on or before the date applies.
2. If the employee has none, the company's assignments, with the same rule.

For a date before the first assignment, the earliest assignment is used. Draft and cancelled assignments are not used, and an assignment for another company does not apply to the employee. If no assignment is found, documents such as Leave Application and [Compensatory Leave Request](/hr/compensatory-leave-request) stop with an error.

## Change the holiday list

A submitted assignment cannot be edited. To move an employee or a company to another list, create a new assignment with the new list and its start date. The old assignment still applies to the dates before it. For the next year, create the new holiday list, here Nova Pune 2028, and assign it from 1 January 2028.



To see all assignments of an employee, open the Holiday List Assignment list and filter **Assigned To** by the employee ID. Filter by the company name to see the company assignments.

## Troubleshooting

### No Holiday List was found for Employee or their company

Neither the employee nor their company has a submitted assignment. Create a company assignment that starts on or before the date in the message. The help article [Why does my Leave Application ask for a Holiday List Assignment?](/hr/leave-management/help-articles/why-does-my-leave-application-ask-for-a-holiday-list-assignment) gives the steps.

### Assignment start date cannot be outside holiday list dates

Assignment Starts From is before the start or after the end of the holiday list. Select a date inside the list, or choose a list that covers the date.

### Holiday List Assignment already exists for this date

The employee or company already has a submitted assignment that starts on the same date. Cancel that assignment first, or use another start date.

## Frequently asked questions

### What happened to the Holiday List field on the Employee and the Company?

Frappe HR now reads holidays only from Holiday List Assignments. When a site was updated to version 16, an assignment was created for each Active employee and each company that had a list set. The article [Where is the Holiday List field on the Employee form in v16?](/hr/organization-management/help-articles/where-is-the-holiday-list-field-on-the-employee-form-in-v16) explains this.

### Does the holiday list on a Shift Type replace the assignment?

The holiday list on a [Shift Type](/hr/shift-type) is used only for [Auto Attendance](/hr/auto-attendance) of that shift. Leave applications and payroll still need a Holiday List Assignment for the employee or the company.

## Related topics

- [Holiday List](/hr/holiday-list)
- [Leave Application](/hr/leave-application)
- [Employee](/hr/employee)
- [Leaves](/hr/leaves)
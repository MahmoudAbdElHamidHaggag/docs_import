---
title: "Employment Type | Frappe HR Documentation"
description: "Set up Employment Types in Frappe HR, such as Full-time, Contract or Apprenticeship, use them in job openings and salary formulas, and filter HR tools by type."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/employment-type"
updated: "2026-11-26"
---

Nova Industries is starting a one-year apprenticeship programme on the press line at its Pune plant. Apprentices learn on the job, get a stipend instead of a salary, and are recorded separately from permanent staff. HR wants an Apprenticeship category to advertise the programme on the careers page, to mark the first two apprentices, Riya Kale and Omkar Shinde, who join on 1 December 2026, and to handle their attendance and pay as a group.



An **Employment Type** is the category under which a person is employed, such as Full-time, Part-time, Contract or Intern. You set it on each [Employee](/hr/employee). Frappe HR then uses it to filter employees in its tools and reports, to show the type of a vacancy on a [Job Opening](/hr/job-opening), and in salary formulas. Employment types are not tied to a company, so all companies on the site share the same list.

## Before you begin

- You have the HR User or HR Manager role.

Frappe HR creates eight types when it is installed: Full-time, Part-time, Probation, Contract, Commission, Piecework, Intern and Apprentice. Create a type only when none of these fits.

## Create an Employment Type

1. Type **Employment Type** in the search bar and open the list. It is not in the workspace sidebars. Select **Add Employment Type**.
2. In the dialog, enter the **Employment Type** name, here Apprenticeship, and select **Save**.
  ![New Employment Type dialog over the Employment Type list, with Employment Type Apprenticeship and the Save button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employment-type-v2-01-new-employment-type.png)

The name is also the record's ID, so it must be unique. To correct it later, rename the record from its form; employees and other records that use it follow the new name.

## Set the Employment Type on an employee

Open the Employee and select the **Employment Type** under **Company Details** on the Details tab. The Employee list also shows this column. Here Riya Kale is on Apprenticeship from her Date of Joining, 1 December 2026.



![Details tab of Riya Kale's Employee record with Date of Joining 12-01-2026 and Employment Type Apprenticeship highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employment-type-v2-02-employee-employment-type.png)

When an apprentice later becomes permanent, record the change with an [Employee Promotion](/hr/employee-promotion) that sets the property Employment Type from Apprenticeship to Full-time on a date. On submit, the Employee's type changes, and the promotion keeps the date and the old and new values. The History In Company table on the Employee tracks only branch, department and designation, so the promotion is the record of the change.

## Use the Employment Type in recruitment

Set the **Employment Type** on a Job Opening, here Press Line Apprentice at the Pune location. A **Job Opening Template** can hold the type as well.



![Job Opening Press Line Apprentice with Employment Type Apprenticeship and Location Pune highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employment-type-v2-03-job-opening.png)

When the opening is published on the website, the careers page at /jobs shows the type as a badge on the opening and lists it as a filter, so candidates can look for apprenticeships only.



![Job Openings page with the Employment Type filter Apprenticeship selected and the Press Line Apprentice opening with the Apprenticeship badge highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employment-type-v2-04-jobs-portal.png)

The type then moves through the hiring steps. A [Job Offer](/hr/job-offer) made from a [Job Applicant](/hr/job-applicant) takes the type from the applicant's Job Opening, and an Employee created from the Job Offer takes it from the offer.

## Use the Employment Type in salary formulas

In the condition or formula of a [Salary Component](/hr/salary-component), the employee's type is available as `employment_type`. For example, a Stipend component with the condition `employment_type == "Apprenticeship"` is paid only to apprentices, while Basic is paid to everyone else. Add both components to the [Salary Structure](/hr/salary-structure).

## Filter employees by Employment Type

Several tools and reports list employees of one type only. In the [Employee Attendance Tool](/hr/employee-attendance-tool), for example, select Apprenticeship in **Employment Type** and select **Get Employees** to mark attendance for Riya and Omkar on their first day.



![Employee Attendance Tool for 12-01-2026 with Employment Type Apprenticeship highlighted and the unmarked employees HR-EMP-00021 Riya Kale and HR-EMP-00022 Omkar Shinde highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employment-type-v2-05-employee-attendance-tool.png)

| Where                                                                                                                                | What the Employment Type does                                  |
| ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| [Leave Control Panel](/hr/leave-control-panel), [Shift Assignment Tool](/hr/shift-assignment-tool), Bulk Salary Structure Assignment | Narrows the list of employees to one type.                     |
| Monthly Attendance Sheet and Shift Attendance reports                                                                                | Filters the report by type.                                    |
| Human Resource dashboard                                                                                                             | Shows Active employees by type in the Employees by Type chart. |


## Troubleshooting

### Employment Type already exists

A type with that name exists, perhaps one of the seven created at install. Use the existing type, since the list is shared by all companies.

### A salary component with an employment\_type condition is not applied

The Employee has no type, or the name in the condition differs from the type's name. The comparison is exact, including capital letters, so check that the condition says "Apprenticeship" and the Employee shows Apprenticeship.

### The type does not show on the careers page

The Job Opening has no Employment Type, or it is not published or not Open. Set the type, tick Publish on website and keep the status Open.

## Frequently asked questions

### Does the Employment Type change leave or holidays?

The type only groups employees. Leave comes from leave policies and allocations, which you can give to one type at a time through the Leave Control Panel.

### Can I delete one of the default types?

A type that no record uses can be deleted. Types linked to employees, job openings or job offers cannot be deleted until those links are changed.

## Related topics

- [Employee](/hr/employee)
- [Job Opening](/hr/job-opening)
- [Salary Component](/hr/salary-component)
- [Designation](/hr/designation)
- [Employee Grade](/hr/employee-grade)
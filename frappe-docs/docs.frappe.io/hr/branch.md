---
title: "Branch | Frappe HR Documentation"
description: "Create Branches in Frappe HR for your company's offices and plants, link them to employees, and filter HR and payroll tools, reports and the directory by branch."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/branch"
updated: "2026-11-26"
---

Nova Industries has run its press line from the Pune plant so far. This week it opened a second plant in Chakan, and Karan Malhotra, one of the Production engineers, moved there on 24 November 2026 to set up the new line. HR needs to record the new site, move Karan to it, and from December plan Chakan's shifts separately from Pune's.



A **Branch** is an office, plant or other site where your employees work. It holds only a name, such as Pune or Chakan. You set it on each [Employee](/hr/employee), and Frappe HR then uses it to group and filter people in its tools, reports and directory. Branches are not tied to a company, so all companies on the site share the same list.

## Before you begin

- You have the HR User or HR Manager role.

## Create a Branch

1. Open the **HR Setup** workspace and select **Branch** under **Masters**. Select **Add Branch**.
  ![Branch list with Chakan and Pune, the Branch link under Masters and the Add Branch button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-branch-01-branch-list.png)
2. In the **New Branch** dialog, enter the **Branch** name, here Chakan, and select **Save**.
  ![New Branch dialog with Branch Chakan and the Save button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-branch-02-new-branch.png)

The name is also the record's ID, so it must be unique. To correct it later, rename the Branch from its form; employees and other records that use it follow the new name. To create many branches at once, use **Import** from the Branch list.

## Give employees a Branch

For a new employee, select the **Branch** under **Company Details** on the Employee's Details tab. When an existing employee moves to another site, record the move with an [Employee Transfer](/hr/employee-transfer) instead of editing the field, so that the change keeps its date.

1. Create an Employee Transfer for the employee, here Karan Malhotra, with the **Transfer Date**, here 24 November 2026.
2. In **Employee Transfer Detail**, add a row for the property Branch. The Current value is filled in, here Pune; set New to Chakan.
3. Save and submit the transfer. It cannot be submitted before the Transfer Date.
  ![Submitted Employee Transfer for Karan Malhotra with Transfer Date 11-24-2026 and the transfer detail row Branch from Pune to Chakan highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-branch-03-employee-transfer.png)

On submit, the Employee's Branch changes to Chakan, and the **History In Company** table on the Employment tab gets a row from the transfer date. The earlier row, for Pune, ends the day before. An [Employee Promotion](/hr/employee-promotion) that changes the Branch does the same.



![History In Company of Karan Malhotra with Pune from 07-01-2025 to 11-23-2026 and Chakan from 11-24-2026 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-branch-04-history-in-company.png)

## Where the Branch is used

Once employees have a Branch, you can work with one site at a time. In the [Shift Assignment Tool](/hr/shift-assignment-tool), for example, select Chakan in the **Branch** quick filter to list only Karan when you assign the Day Shift from 1 December.



![Shift Assignment Tool with Shift Type Day Shift from 12-01-2026 and the Branch quick filter Chakan highlighted, listing HR-EMP-00016 Karan Malhotra of Chakan](https://novacompanies.m.frappe.cloud/files/docs-20261126-branch-05-filter-by-branch.png)

| Where                                                                                                                           | What the Branch does                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [Payroll Entry](/hr/payroll-entry)                                                                                              | Filters the employees whose salary slips are created. Each [Salary Slip](/hr/salary-slip) also shows the employee's Branch. |
| Shift Assignment Tool, [Employee Attendance Tool](/hr/employee-attendance-tool), [Leave Control Panel](/hr/leave-control-panel) | Narrows the list of employees to one branch.                                                                                |
| [Roster](/hr/roster)                                                                                                            | Filters the month view by branch.                                                                                           |
| [Organizational Chart](/hr/organizational-chart)                                                                                | Shows the branch on each card, and filters the Directory by Office.                                                         |
| [Appraisal Cycle](/hr/appraisal-cycle)                                                                                          | Limits the appraisees of a cycle to a branch.                                                                               |
| [Job Opening](/hr/job-opening) and [Job Offer](/hr/job-offer)                                                                   | Records the location of the opening and the branch offered.                                                                 |


Lists and reports of employee records can also be filtered and grouped by Branch.

## Troubleshooting

### Branch already exists

A Branch with that name exists already, perhaps created for another company. Use the existing one, since the list is shared, or choose a more specific name such as Chakan Plant 2.

### Employee Transfer cannot be submitted before Transfer Date

The Transfer Date is in the future. Save the transfer and submit it on or after that date.

### Cannot delete a Branch

Employees or other records still link to it. Move those employees to another branch first, or keep the Branch for history.

## Frequently asked questions

### Can each company have its own branches?

Branches are shared by all companies. Use names that make the site clear, and filter by company as well as branch where both matter.

### Does the Branch decide the holiday list or shift?

The Branch only groups employees. Holidays come from Holiday List Assignments and shifts from Shift Assignments, which you can create for a branch's employees using the branch filters above.

## Related topics

- [Employee](/hr/employee)
- [Department](/hr/department)
- [Designation](/hr/designation)
- [Employment Type](/hr/employment-type)
- [Employee Grade](/hr/employee-grade)
- [Employee Group](/hr/employee-group)
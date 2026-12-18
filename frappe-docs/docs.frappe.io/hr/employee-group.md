---
title: "Employee Group | Frappe HR Documentation"
description: "Create Employee Groups in Frappe HR to keep a named list of employees, for example to route incoming calls to a team through the call handling schedule."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/employee-group"
updated: "2026-11-26"
---

Nova Industries is commissioning its new plant in Chakan with three engineers from the Pune plant: Karan Malhotra, Aditi Sharma and Siddharth Iyer. They come from different teams and keep their own departments and managers, but for the next few months they work as one crew, and calls to the plant's support line during the day shift must reach all three of them.



An **Employee Group** is a named list of employees, such as Chakan Commissioning Crew. Unlike a [Department](/hr/department) or a [Branch](/hr/branch), it is not a field on the [Employee](/hr/employee) record, so one employee can be in many groups and the members can come from anywhere in the company. The group stores each member's name and user, which ERPNext uses to route calls and messages to the group.

## Before you begin

- The members exist as Employee records. To receive calls, each member also needs a user, set as **User ID** on the Employee.
- You have the HR User or HR Manager role.

## Create an Employee Group

1. Open the **HR Setup** workspace and select **Employee Group** under **Masters**. Select **Add Employee Group**.
2. Enter the **Name** of the group, here Chakan Commissioning Crew. The name is also the record's ID, so it must be unique.
3. In the **Employee** table, add a row for each member and select the employee, here HR-EMP-00016 Karan Malhotra, HR-EMP-00020 Aditi Sharma and HR-EMP-00010 Siddharth Iyer. The **Employee Name** and **ERPNext User ID** are filled in from the Employee. Save.
  ![Employee Group Chakan Commissioning Crew with the Employee Group link under Masters, the title and the Employee table with Karan Malhotra, Aditi Sharma and Siddharth Iyer and their user IDs highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employee-group-01-new-employee-group.png)

Each employee can appear only once in a group. The name and user in the table are for reference; calls and messages go to the user currently set on each member's Employee record.

## Route calls to a group

Employee Groups are used by the telephony settings of ERPNext, when a telephony app such as an Exotel or Twilio integration is installed. In **Incoming Call Settings** for the support number, add a row to the **Call Handling Schedule** with the day, the From Time and To Time of the day shift, and the **Agent Group** Chakan Commissioning Crew. Calls in that slot then go to the users of the group's Active members, one after the other or all at once, as set in **Call Routing**.



A **Communication Medium** uses groups in the same way, with a group for each timeslot and a **Catch All** group for times no slot covers.

## Employee Group or another master

Frappe HR's own tools, such as the [Shift Assignment Tool](/hr/shift-assignment-tool), the [Leave Control Panel](/hr/leave-control-panel) and [Payroll Entry](/hr/payroll-entry), do not filter by Employee Group. To handle a set of employees together there, use a field on the Employee record instead:

| To group employees by         | Use                                                                       |
| ----------------------------- | ------------------------------------------------------------------------- |
| Functional unit and approvers | Department                                                                |
| Site where they work          | Branch, changed with an [Employee Transfer](/hr/employee-transfer)        |
| Job title                     | [Designation](/hr/designation)                                            |
| Level or pay scale            | [Employee Grade](/hr/employee-grade)                                      |
| Who reports to whom           | Reports to, shown in the [Organizational Chart](/hr/organizational-chart) |


## Troubleshooting

### An employee can only appear once in an Employee Group

The same employee is in two rows of the table. Remove the duplicate row and save.

### A member does not receive calls

The member's Employee record has no User ID, or the employee is no longer Active. Set the User ID on the Employee, or replace the member in the group.

## Frequently asked questions

### Can an employee be in more than one group?

An employee can be in any number of groups, since the group is not stored on the Employee record. Each group lists its own members.

### Do group members change when an employee leaves?

The group keeps its rows until you change them, although only Active employees receive calls. When a member leaves through [Employee Separation](/hr/employee-separation), remove their row from each group.

## Related topics

- [Employee](/hr/employee)
- [Department](/hr/department)
- [Branch](/hr/branch)
- [Designation](/hr/designation)
- [Employee Grade](/hr/employee-grade)
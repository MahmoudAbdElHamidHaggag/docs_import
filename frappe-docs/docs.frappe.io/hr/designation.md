---
title: "Designation | Frappe HR Documentation"
description: "Create Designations in Frappe HR for job titles, with a description, the skills the role needs and a default appraisal template for appraisal cycles."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/designation"
updated: "2026-11-26"
---

Nova Industries is hiring press operators for the press line at its Pune plant. Before the first offers go out, HR wants a Press Operator job title that says what the role does, lists the skills every operator must have, and makes sure each operator is reviewed against the right goals in the next appraisal cycle.



A **Designation** is a job title, such as Engineer, Press Operator or HR Manager. You set it on each [Employee](/hr/employee). Besides the name, a designation can hold a description, the skills the role needs and a default [Appraisal Template](/hr/appraisal-template). Designations are not tied to a company, so all companies on the site share the same list.

## Before you begin

- To list skills, create each Skill first, here Press Operation, Die Setting and Lockout Tagout.
- To set a default template, create the Appraisal Template first, here Press Operator Review.
- You have the HR User or HR Manager role.

## Create a Designation

1. Open the **HR Setup** workspace and select **Designation** under **Masters**. Select **Add Designation**. The quick entry dialog asks only for the name; select **Edit Full Form** to fill in the other fields.
  ![Designation list with the Designation link under Masters and the Add Designation button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-designation-01-designation-list.png)
2. Enter the **Designation** name, here Press Operator. The name is also the record's ID, so it must be unique.
3. Optionally, enter a **Description** of the role, and select the default **Appraisal Template**, here Press Operator Review.
4. In **Required Skills**, add a row for each skill the role needs, here Press Operation, Die Setting and Lockout Tagout. Save.
  ![New Designation form with Designation Press Operator, the description, Appraisal Template Press Operator Review and the Required Skills Press Operation, Die Setting and Lockout Tagout highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-designation-02-new-designation.png)

To correct the name later, rename the Designation from its form; employees and other records that use it follow the new name.

## Required Skills and the Employee Skill Map

The Required Skills table lists the skills only, without a proficiency level. When you create an [Employee Skill Map](/hr/employee-skill-map) for an operator, the designation is taken from the Employee, and the skills of the designation are added to the map, each with a proficiency of one star. You then rate each skill for that employee and add any trainings.

## Appraisal Template

When you get employees in an [Appraisal Cycle](/hr/appraisal-cycle), each appraisee's template is filled in from their designation. All press operators then get the Press Operator Review template, with its goals and their weights. You can still change the template of one appraisee in the cycle before you create the appraisals.

## Where the Designation is used

| Where                                                                                                                                                                                            | What the Designation does                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| [Payroll Entry](/hr/payroll-entry), [Leave Control Panel](/hr/leave-control-panel), [Shift Assignment Tool](/hr/shift-assignment-tool), [Employee Attendance Tool](/hr/employee-attendance-tool) | Narrows the list of employees to one designation.                  |
| [Job Opening](/hr/job-opening) and [Staffing Plan](/hr/staffing-plan)                                                                                                                            | Records the role you are hiring for and how many vacancies it has. |
| [Employee Promotion](/hr/employee-promotion)                                                                                                                                                     | Records a change of designation from a date.                       |
| [Organizational Chart](/hr/organizational-chart)                                                                                                                                                 | Shows the designation on each card.                                |


## Troubleshooting

### Appraisal Template Missing

Some appraisees in an Appraisal Cycle have a designation without an Appraisal Template. Set the template on those designations and get the employees again, or select a template for each of them in the cycle's employees table.

### Designation already exists

A designation with that name exists, perhaps created for another company. Use the existing one, since the list is shared by all companies.

### Skills of a new designation do not appear in an existing Skill Map

The skills are added only when the designation is set on the map. Add the new skills to the map by hand, or create the map again.

## Frequently asked questions

### Can I set a proficiency level for each required skill?

The designation lists the skills only. Proficiency is rated for each employee on their Employee Skill Map.

### Does changing the designation's template change existing appraisals?

Appraisals that exist keep their template. The new template is used the next time you get employees in an Appraisal Cycle.

## Related topics

- [Employee](/hr/employee)
- [Department](/hr/department)
- [Employee Grade](/hr/employee-grade)
- [Employee Skill Map](/hr/employee-skill-map)
- [Appraisal Template](/hr/appraisal-template)
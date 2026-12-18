---
title: "Employee | Frappe HR Documentation"
description: "Create and manage Employee records in Frappe HR: personal and job details, approvers, default shift, user access, assignments, the employee profile and exit."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/employee"
updated: "2026-11-20"
---

Aditi Sharma joins the Production department at the Nova Industries Pune branch as an engineer on 1 December 2026. She reports to Aarav Mehta, works the Day Shift, and Avery Stone approves her leave and expense claims. Before she can apply for leave, check in or be paid, HR creates her Employee record.



The **Employee** record holds everything Frappe HR knows about a person who works for your company: personal and contact details, job details, approvers, attendance settings, payroll details and exit details. Leave, attendance, shifts, expense claims and payroll all start from it. The Employee ID comes from **Employee Naming By** in [HR Settings](/hr/hr-settings): a naming series such as HR-EMP-00020, the Employee Number you enter, or the full name.

## Before you begin

- The Company exists, and the Departments, Designations and Branches you use are set up.
- Employee Naming By is set in HR Settings.
- You have the HR User or HR Manager role.

## Create an Employee

1. Open the **HR Setup** workspace and select **Employee**. Select **Add Employee**.
  ![Employee list with the Employee sidebar link and the Add Employee button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261120-employee-01-employee-list.png)
2. On the **Details** tab, enter the **First Name**, and the Middle Name and **Last Name** if any. The Full Name is built from them.
3. Enter the **Gender**, **Date of Birth** and **Date of Joining**. Keep **Status** as Active.
4. Under **Company Details**, select the **Company**, here Nova Industries, and the [Department](/hr/department), which must belong to that company. Then select the **Designation**, **Branch**, **Reports to**, Grade and [Employment Type](/hr/employment-type), such as Full-time, Probation or Intern.
  ![New Employee Details tab with First Name Aditi, Last Name Sharma, Gender, Date of Birth, Date of Joining 12-01-2026, Company Nova Industries, Department Production - NID, Designation Engineer, Reports to HR-EMP-00002 and Employment Type Full-time highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261120-employee-02-new-employee-details.png)
5. To give the employee a login now, tick **Create User Automatically** under **User Details**. See the section on user access below.
6. Fill in the other tabs as needed, then select **Save**.

## Set attendance details and approvers

The **Employment** tab holds the settings that HR transactions read for this employee.

- **Attendance Device ID (Biometric/RF tag ID)** is the employee's ID on your attendance device, used to match check-ins synced from it.
- **Default Shift** is used on dates when the employee has no [Shift Assignment](/hr/shift-assignment). It is a [Shift Type](/hr/shift-type), here Day Shift.
- **Leave Approver** is filled in on the employee's [Leave Application](/hr/leave-application). The approver is notified and approves or rejects it.
- **Expense Approver** is filled in on the employee's [Expense Claim](/hr/expense-claim).
- **Shift Request Approver** is filled in on the employee's [Shift Request](/hr/shift-request).

When you save, the Leave Approver gets the Leave Approver role and the Expense Approver gets the Expense Approver role if they do not have it yet. If an approver is not set here, the approvers of the employee's Department are offered instead.



![Employment tab with Default Shift Day Shift, Expense Approver and Leave Approver avery.stone@nova.example and the empty Shift Request Approver highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261120-employee-03-employment-tab.png)

The same tab has the **Joining** dates: Offer Date, Confirmation Date, Contract End Date, Notice (days) and Date Of Retirement. Date Of Retirement is filled in from the Date of Birth and the Retirement Age in HR Settings, or 60 years if no age is set. Further down are the Bio / Cover Letter, Educational Qualification, Previous Work Experience and History In Company tables.

## Personal and payroll details

The **Personal** tab holds the mobile number, company and personal email, current and permanent address, emergency contact, marital status, blood group, family background, health details, health insurance, passport details and a **Documents** table. In **Preferred Contact Email**, select Company Email, Personal Email or User ID. That address is used for HR notifications and as the email when a User is created for the employee.



The **Payroll** tab holds the Cost to Company (CTC), the Salary Currency, which defaults to the company currency, and the **Salary Mode**: Bank, Cash or Cheque. With Bank, the Bank Name, Bank A/C No. and IBAN fields appear. These details are copied to the employee's [Salary Slip](/hr/salary-slip) and used for the bank entry when salaries are paid through a [Payroll Entry](/hr/payroll-entry). The **Payroll Cost Center** is filled in from the Department if empty, and the Payroll Entry books the salary against it. The **Employee Advance Account** is used when you create an [Employee Advance](/hr/employee-advance); without it the company's default account is used.

## Give the employee user access

A User linked in **User ID** becomes the default employee on all of that person's HR forms, so they can apply for leave, check in and submit claims for themselves. There are three ways to create and link the User.

- When creating the Employee, tick **Create User Automatically**. The User is created on save from the Preferred, Company or Personal email, one of which must be filled in.
- For a saved Employee, select **Create User**, check or enter the **Email** in the dialog, and select **Create**.
- When importing employees, add the Create User Automatically column with the value 1.

Keep **Create User Permission** ticked, as it is by default, so that the User sees only their own Employee record and company. The linked User is disabled when the employee's status changes from Active, and enabled again when it returns to Active. For roles and permissions, see [Adding Users](https://docs.frappe.io/erpnext/adding-users).



![Saved Employee Aditi Sharma with the Create User button and the Create Assignments menu showing Holiday List, Shift and Shift Schedule highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261120-employee-04-create-assignments.png)

## Create assignments for the employee

For a saved, Active employee, the **Create Assignments** menu creates the records that apply policies to them:

| Option           | Creates                                                                                                        |
| ---------------- | -------------------------------------------------------------------------------------------------------------- |
| Holiday List     | A Holiday List Assignment, in a dialog                                                                         |
| Leave Policy     | A Leave Policy Assignment, in a dialog. Shown only when a submitted Leave Policy exists.                       |
| Salary Structure | A new Salary Structure Assignment form. Shown only when the company has an active, submitted Salary Structure. |
| Shift            | A new Shift Assignment form                                                                                    |
| Shift Schedule   | A new Shift Schedule Assignment form. Shown only when a submitted Shift Schedule exists.                       |


The employee's holidays come from a Holiday List Assignment rather than a field on the form. An assignment for the whole company applies to every employee who has none of their own. To give Aditi a [Holiday List](/hr/holiday-list) from her joining date, select **Create Assignments** &gt; **Holiday List**, select the Holiday List and **Assignment Starts From**, and select **Save**. The date must fall within the Holiday List's dates. Then open the saved assignment and submit it, as only submitted assignments apply.



![New Holiday List Assignment dialog for HR-EMP-00020 with Holiday List Nova Industries 2026, Assignment Starts From 12-01-2026 and the Save button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261120-employee-05-holiday-list-assignment.png)

## Profile and overview

The **Profile** tab shows the employee's profile page. Its card shows the employee's photo from the Employee record, designation, department, branch, manager, company email, mobile number and birthday. The public part is visible to desk users who can see the [Organizational Chart](/hr/organizational-chart) of the company.



Only the employee writes the rest of the public part, from their own profile: a cover image, a one-line headline, text sections such as About me, How I like to work and Currently, an Ask me about list, photos with captions, and links. When the employee opens their own profile, it suggests the text sections they have not written yet under **Ideas for your profile**.



The private part is visible only to the employee and to HR. It has the Personal, Bank account, Documents, Assets and Employment sections. The employee can change their own personal, contact and emergency details there, and request a change to their bank account, which HR approves. Documents lists the employee's documents and any required document type they have not given yet.



![Profile tab of Aditi Sharma with her cover image, photo, headline, About me, Ask me about and Photos, and the Profile tab, the public profile section for everyone at Nova Industries and the private sections for Aditi Sharma and HR highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261120-employee-06-employee-profile-filled.png)

The **Overview** tab shows the employee's gross pay, net pay, attendance and leave balance for a period you choose, with links to the related reports.

## Create employees in bulk

To create many employees at once, use [Data Import](https://docs.frappe.io/erpnext/data-import). Open the Employee list, select **Import** from the menu, download the template, and fill in at least the First Name, Gender, Date of Birth, Date of Joining, Company and Status for each row. To create Users at the same time, fill in the Company Email or Preferred Contact Email and set Create User Automatically to 1. Upload the file and start the import.

## When an employee leaves

Record the exit on the **Exit** tab: Resignation Letter Date, **Relieving Date**, Exit Interview Held On, New Workplace, Leave Encashed? with the Encashment Date, Reason for Leaving and Feedback. Then set **Status** to Left. A Relieving Date is required for this, and no Active employee may still report to the person. The linked User is disabled, and so are Sales Persons linked to the employee unless open sales still need them. Most HR transactions only let you select Active employees.

## Troubleshooting

### Please setup Employee Naming System in Human Resource &gt; HR Settings

Employee Naming By is empty in HR Settings. Set it to Naming Series, Employee Number or Full Name, then save the Employee again.

### Cannot Relieve Employee

Active employees still report to the person you are setting to Left. Change Reports to on the listed employees, then set the status again.

### Department does not belong to Company

The selected Department belongs to another company. Select a department of the employee's company, or create one.

### Company or Personal Email is mandatory when Create User Automatically is enabled

The User needs an email address. Enter the Company Email or Personal Email on the Personal tab, or clear Create User Automatically and create the User later.

## Frequently asked questions

### Why is there no Holiday List field on the form?

Holiday lists are given through Holiday List Assignments, for the employee or for the whole company, so that the list can change from a given date. Use Create Assignments &gt; Holiday List.

### Why are Leave Policy and Salary Structure missing from Create Assignments?

These options appear only when a submitted Leave Policy, or an active submitted Salary Structure for the employee's company, exists and you may use it. Create and submit one first.

## Related topics

- [Employee Onboarding](/hr/employee-onboarding)
- [Employee Separation](/hr/employee-separation)
- [Leave Management](/hr/leaves)
- [Payroll Setup](/hr/payroll-setup)
- [Designation](/hr/designation)
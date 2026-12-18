---
title: "Employee Health Insurance | Frappe HR Documentation"
description: "Record health insurance providers in Frappe HR and link each employee to their provider and policy number on the Personal tab of the Employee record."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/employee-health-insurance"
updated: "2026-11-26"
---

From December 2026, Nova Industries covers its Pune plant employees under a group health policy with Sahyadri Group Health Cover. Each employee gets a member number on the policy card, and HR wants that number on the employee's record, so that it is at hand when an employee is admitted to hospital or asks for a copy. Aditi Sharma, who joins on 1 December, is the first to get her number, SGH-2026-0458.



**Employee Health Insurance** is the list of health insurance providers that cover your employees. Each record holds only the provider's name. On each [Employee](/hr/employee), you then select the provider and enter the employee's policy or member number. Frappe HR does not calculate premiums or claims; to pay or deduct a premium through payroll, use a [Salary Component](/hr/salary-component).

## Before you begin

- You have the HR Manager role to create providers. HR Users can select an existing provider on the Employee.

## Create an Employee Health Insurance

1. Type **Employee Health Insurance** in the search bar and open the list. It is not in the HR Setup sidebar. Select **Add Employee Health Insurance**.
2. In the dialog, enter the **Health Insurance Name**, here Sahyadri Group Health Cover, and select **Save**.
  ![New Employee Health Insurance dialog with Health Insurance Name Sahyadri Group Health Cover and the Save button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employee-health-insurance-01-new-health-insurance.png)

The name is also the record's ID, so it must be unique. To correct it later, rename the record from its form; employees that use it follow the new name. You can also create a provider from the Health Insurance Provider field on an Employee, by typing the name and selecting the option to create it.

## Record an employee's health insurance

1. Open the [Employee](/hr/employee), here Aditi Sharma, and go to the **Personal** tab.
2. Expand the **Health Insurance** section and select the **Health Insurance Provider**, here Sahyadri Group Health Cover.
3. Enter the **Health Insurance No**, here SGH-2026-0458. This field appears once a provider is selected. Save.
  ![Personal tab of Aditi Sharma's Employee record with Health Insurance Provider Sahyadri Group Health Cover and Health Insurance No SGH-2026-0458 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employee-health-insurance-02-employee-health-insurance.png)

Fill these fields in as part of [Employee Onboarding](/hr/employee-onboarding) for each new hire. To fill them in for many employees at once, use [Data Import](https://docs.frappe.io/erpnext/data-import) to update the Employee records. To see who is covered by a provider, filter the Employee list by Health Insurance Provider.

## Troubleshooting

### The Health Insurance No field is missing

The field appears only after a Health Insurance Provider is selected. Select the provider first.

### You cannot create a provider

Only users with the HR Manager role can create Employee Health Insurance records. Ask an HR Manager to add the provider.

## Frequently asked questions

### Can I record more than one policy for an employee?

The Employee record holds one provider and one number. For other policies, attach the policy documents in the Documents table on the Personal tab.

### Where do I record the cover amount or premium?

Employee Health Insurance stores the provider name only. Keep the policy terms in your documents, and add the premium to salaries as a Salary Component in the employee's [Salary Structure](/hr/salary-structure).

## Related topics

- [Employee](/hr/employee)
- [Employee Onboarding](/hr/employee-onboarding)
- [Salary Component](/hr/salary-component)
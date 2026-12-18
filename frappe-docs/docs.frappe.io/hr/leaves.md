---
title: "Leaves | Frappe HR Documentation"
description: "Set up leave in Frappe HR in the right order: holiday lists, leave types, leave periods and policies, then allocate leave and track balances."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leaves"
updated: "2026-11-26"
---

HR at the Nova Industries plant in Pune is getting leave ready for 2027. The plant needs its holidays for the year, an Annual Leave that employees earn each month, and one leave policy for its staff. Before 1 January 2027, every employee in Pune must have their 2027 leave allocated.



Leave management in Frappe HR covers the days employees do not work and the leave they can take. You set up holidays, leave types and policies once a year, allocate leave to employees, and employees then apply for leave against their balance. Each step uses its own document, and this page shows how they fit together.

## Open the Leaves workspace

All leave documents are in the **Leaves** workspace. Its sidebar has three groups: **Leave Allocations**, **Holidays** and **Leave Setup**. The workspace home shows the Leave Applications by Type chart and the number of employees on leave today.



![Leaves workspace with the Leave Allocations, Holidays and Leave Setup groups highlighted in the sidebar](https://novacompanies.m.frappe.cloud/files/docs-20261126-leaves-01-leaves-workspace.png)

## How the leave documents fit together

| Document                                                                   | What it does                                                       | Nova example                        |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------- |
| [Holiday List](/hr/holiday-list)                                           | Holds the weekly offs and public holidays of a year.               | Nova Pune 2027                      |
| [Holiday List Assignment](/hr/hr/leave-management/holiday-list-assignment) | Links a holiday list to a company or an employee from a date.      | Nova Industries from 1 January 2027 |
| [Leave Type](/hr/leave-type)                                               | Defines a kind of leave and its rules.                             | Annual Leave, earned monthly        |
| [Leave Period](/hr/leave-period)                                           | Sets the leave year of a company.                                  | 1 January to 31 December 2027       |
| [Leave Policy](/hr/leave-policy)                                           | Lists the leave types and the days a year for each.                | Nova Staff 2027                     |
| [Leave Policy Assignment](/hr/leave-policy-assignment)                     | Gives a policy to one employee and creates their allocations.      | Aditi Sharma                        |
| [Leave Control Panel](/hr/leave-control-panel)                             | Gives a policy or a leave type to many employees at once.          | All Pune staff                      |
| [Leave Allocation](/hr/leave-allocation)                                   | Holds the leave of one type that an employee can take in a period. | 8 days of Casual Leave              |
| [Leave Adjustment](/hr/hr/leave-management/leave-adjustment)               | Adds or removes days from an allocation.                           | 2 more days for Karan Malhotra      |


## Set up leave for a new year

1. Create the **Holiday List** for the year, and assign it to the company with a **Holiday List Assignment**. Assign a different list to the employees who need one.
2. Check the **Leave Types**. Frappe HR creates Casual Leave, Compensatory Off, Sick Leave, Privilege Leave and Leave Without Pay at install. Add your own types, such as Annual Leave.
3. Create the **Leave Period** of the company for the year.
4. Create and submit a **Leave Policy** with the days a year for each leave type.
5. Assign the policy to employees in the **Leave Control Panel**, or to one employee with a **Leave Policy Assignment**. Frappe HR creates a **Leave Allocation** for each leave type in the policy.

## How employees use their leave

Employees apply for leave with a [Leave Application](/hr/leave-application). The leave type list shows the types they have an allocation for on those dates, and the Leave Without Pay types. The leave approver approves or rejects the application, and the days are taken from the balance. Holidays inside the leave are not counted, unless the leave type counts them.



Employees who work on a holiday can ask for a day off in return with a [Compensatory Leave Request](/hr/compensatory-leave-request). Unused leave of an encashable type can be paid out with a [Leave Encashment](/hr/leave-encashment). A [Leave Block List](/hr/leave-block-list) stops leave on busy dates, such as a plant shutdown for maintenance.

## Track leave balances

Each allocation, application, adjustment, encashment and expiry creates a [Leave Ledger Entry](/hr/leave-ledger-entry). The balance is the sum of these entries. To see balances, open **Leave Balance** or **Leave Balance Summary** under **Reports** in the Leaves sidebar, or select **View Leave Balance** on a Leave Allocation.

## Troubleshooting

### No Holiday List was found for Employee

Neither the employee nor their company has a submitted Holiday List Assignment that covers the date. Assign a holiday list to the company, or to the employee, from a date on or before the leave date.

### The Leave Type list is empty in a Leave Application

The employee has no submitted allocation that covers the leave dates. Assign a leave policy for the period, or create a Leave Allocation, and select the leave dates again.

## Frequently asked questions

### Do I need a Leave Period to allocate leave?

A Leave Period is needed only when the allocation is based on it. A Leave Policy Assignment can also start from the date of joining or use dates that you enter, and the Leave Control Panel offers the same choices.

### In which order should I set up leave?

Set up holidays first, then leave types, the leave period and the policy, and allocate leave last. Leave Applications need both an allocation and a holiday list for the leave dates.

## Related topics

- [Leave Application](/hr/leave-application)
- [Leave Allocation](/hr/leave-allocation)
- [Earned Leaves](/hr/earned-leaves)
- [Leave Ledger Entry](/hr/leave-ledger-entry)
- [Compensatory Leave Request](/hr/compensatory-leave-request)
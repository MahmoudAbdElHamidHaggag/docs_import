---
title: "Leave Ledger Report | Frappe HR Documentation"
description: "Use the Leave Ledger report in Frappe HR to see every allocation, application, adjustment, encashment and expiry behind an employee's leave balance."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leave-ledger-report"
updated: "2026-11-27"
---

At the end of November 2026, HR at the Nova Industries plant in Pune checks the year's leave records before payroll. They want one list with every leave transaction of the company in 2026: the allocations, the leave taken, Karan Malhotra's adjustment and encashment, Vikram Joshi's compensatory day and the expiry of Kavya Rao's unused leave.



The **Leave Ledger** report lists the [Leave Ledger Entry](/hr/leave-ledger-entry) records for a period, one row for each change to a leave balance. Days added show in green, and days deducted in red.

## Open the report

1. Type **Leave Ledger** in the search bar and open the report. It is not in the Reports group of the Leaves sidebar.
2. Set the **From Date** and **To Date**, here 1 January to 31 December 2026, and the **Company**, here Nova Industries.
3. Narrow the rows with **Leave Type**, **Employee**, **Employee Status**, **Department**, **Transaction Type** or **Transaction Name**. Employee Status is Active by default.
  ![Leave Ledger report for 01-01-2026 to 12-31-2026 and company Nova Industries with the filters highlighted, and the rows for Kavya Rao, Vikram Joshi, Karan Malhotra and Riya Kale highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-ledger-report-01-leave-ledger-report.png)

Select the company before the employee. The Employee filter offers only employees of the selected company.

## Columns in the report

| Column                                             | What it shows                                                                                                                                                                                                                        |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Employee, Employee Name                            | Whose balance changed, from the [Employee](/hr/employee) record.                                                                                                                                                                     |
| Creation Date                                      | When the entry was created.                                                                                                                                                                                                          |
| From Date, To Date                                 | The dates the entry applies to.                                                                                                                                                                                                      |
| Leaves                                             | The days added or deducted.                                                                                                                                                                                                          |
| Leave Type                                         | The [Leave Type](/hr/leave-type).                                                                                                                                                                                                    |
| Transaction Type, Transaction Name                 | The document that created the entry: [Leave Allocation](/hr/leave-allocation), [Leave Application](/hr/leave-application), [Leave Encashment](/hr/leave-encashment) or [Leave Adjustment](/hr/hr/leave-management/leave-adjustment). |
| Is Carry Forward, Is Expired, Is Leave Without Pay | Flags for carried-forward days, expiries and leave without pay.                                                                                                                                                                      |
| Company, Holiday List                              | The company and the [Holiday List](/hr/holiday-list) of the entry.                                                                                                                                                                   |


In the Nova example, Kavya Rao's rows show her 8-day allocation, half a day of leave and an expiry of 7.5 days dated 31 December 2026. That expiry was created when her 2027 allocation carried the balance forward. Vikram Joshi's [Compensatory Leave Request](/hr/compensatory-leave-request) appears as a 1-day allocation of Compensatory Off.

## Open the report from a document

A submitted allocation, application, adjustment or encashment has a **View Ledger** button. It opens this report filtered by the document's dates, company, transaction type and name, so you see only its entries.

## Troubleshooting

### The employee did not match any results

The selected company is not the employee's company. Select the employee's company first, then the employee.

### The report is empty for a left employee

Employee Status is Active by default. Change it to Left, or clear it.

## Frequently asked questions

### How do I see the balance instead of each transaction?

Use the Leave Balance or Leave Balance Summary report under Reports in the Leaves sidebar. The [Employee Leave Balance Summary](/hr/reports/employee-leave-balance-summary) page describes it.

### Can I export the report?

Select Actions and then Export to download the rows as a spreadsheet, or use the print button.

## Related topics

- [Leave Ledger Entry](/hr/leave-ledger-entry)
- [Employee Leave Balance Summary](/hr/reports/employee-leave-balance-summary)
- [Leave Allocation](/hr/leave-allocation)
- [Leaves](/hr/leaves)
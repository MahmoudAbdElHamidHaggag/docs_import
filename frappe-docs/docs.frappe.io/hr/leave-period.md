---
title: "Leave Period | Frappe HR Documentation"
description: "Create a Leave Period in Frappe HR to set the leave year of a company, link its optional holidays and allocate leave for the period."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leave-period"
updated: "2026-11-26"
---

Nova Industries runs its leave year from January to December. For 2027, HR in Pune needs one leave year from 1 January to 31 December 2027, so that leave can be allocated for those dates and employees can take the three optional holidays of the year. HR creates it as the 2027 Leave Period of the company.



A **Leave Period** is the leave year of one company. You allocate the days of a [Leave Policy](/hr/leave-policy) for the period with a [Leave Policy Assignment](/hr/leave-policy-assignment) or the [Leave Control Panel](/hr/leave-control-panel), and the period holds the list of optional holidays for that year. The [Leaves](/hr/leaves) page shows where the period fits in the yearly setup.

## Before you begin

- For optional holidays, a [Holiday List](/hr/holiday-list) with only the optional dates exists, here Nova Optional Holidays 2027.
- You have the HR User or HR Manager role.

## Create a Leave Period

1. In the **Leaves** workspace, select **Leave Period** under **Leave Setup**, and select **Add Leave Period**.
2. Enter the **From Date** and **To Date**, here 1 January and 31 December 2027, and select the **Company**, here Nova Industries.
3. Select **Is Active**. Only active periods are used for optional holidays, compensatory leave and the limits of leave types.
4. Optionally, select the **Holiday List for Optional Leave**, here Nova Optional Holidays 2027. Save.
  ![New Leave Period with the Leave Period link under Leave Setup, From Date 01-01-2027, To Date 12-31-2027, Is Active, Company Nova Industries and Holiday List for Optional Leave Nova Optional Holidays 2027 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-period-01-new-leave-period.png)

The period gets an ID such as HR-LPR-2026-00001. The year in the ID is the year it was created, not the year it covers, so the 2027 period created in November 2026 has 2026 in its ID.

## Where the Leave Period is used

| Where                                                        | What the Leave Period does                                                                                                                                                                                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Leave Policy Assignment                                      | With Assignment based on set to Leave Period, the Effective From and Effective To dates are taken from the period. See [Leave Policy Assignment and Allocation](/hr/leave-management/help-articles/leave-policy-assignment-and-allocation). |
| Leave Control Panel                                          | With Dates Based On set to Leave Period, the latest active period of the company is filled in, and leave is allocated for its dates.                                                                                                        |
| [Leave Application](/hr/leave-application)                   | For a [Leave Type](/hr/leave-type) marked Leave for optional holiday, every leave date must be in the period's optional holiday list.                                                                                                       |
| [Compensatory Leave Request](/hr/compensatory-leave-request) | The leave is added to an allocation in the active period that covers the day after the work.                                                                                                                                                |
| [Leave Allocation](/hr/leave-allocation)                     | The Maximum Leave Allocation Allowed per Leave Period of a leave type counts all allocations of the employee inside the period.                                                                                                             |


## Troubleshooting

### To date can not be equal or less than from date

The To Date is on or before the From Date. Enter a To Date after the From Date.

### A Leave Period exists between these dates

Another period of the same company overlaps the dates. Periods of one company cannot overlap, so change the dates or use the existing period.

### No Leave Period Found on a Compensatory Leave Request

There is no active period of the company for the day after the work dates. Create the period for that year, or select Is Active on it.

### Optional Holiday List not set for leave period

An employee applied for optional leave, but the active period has no Holiday List for Optional Leave. Select the list on the period.

## Frequently asked questions

### Can two companies share one Leave Period?

Each period belongs to one company. Create a period for each company, even when the dates are the same, here one for Nova Industries and one for each other Nova company.

### Should I clear Is Active on last year's period?

Keep it active while employees can still apply for leave or ask for compensatory leave in that year. Periods for different years do not overlap, so leaving an old period active does not affect the new year.

## Related topics

- [Leave Policy](/hr/leave-policy)
- [Leave Policy Assignment](/hr/leave-policy-assignment)
- [Leave Control Panel](/hr/leave-control-panel)
- [Holiday List](/hr/holiday-list)
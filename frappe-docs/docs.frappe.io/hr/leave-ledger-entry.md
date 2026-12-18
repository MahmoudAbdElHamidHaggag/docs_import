---
title: "Leave Ledger Entry | Frappe HR Documentation"
description: "Understand Leave Ledger Entries in Frappe HR, the records behind every leave balance that allocations, applications, adjustments and encashments create."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leave-ledger-entry"
updated: "2026-11-27"
---

Karan Malhotra of Nova Industries asks HR in Pune how much 2026 Casual Leave he has left. His allocation says 8, he got 2 more days later, he encashed 3 and he has 2 days of approved leave in December. HR opens the Leave Ledger Entry list for Karan to see each change and the balance they add up to.



A **Leave Ledger Entry** is one change to an employee's leave balance. Frappe HR creates these entries for you when leave documents are submitted or cancelled, and the leave balance of an employee is the sum of their entries for a leave type and period. You do not create them by hand.

## Which documents create entries

| Document                                                     | Entry                                                                                 |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| [Leave Allocation](/hr/leave-allocation)                     | Adds the new days. Carried-forward days get a separate entry marked Is Carry Forward. |
| [Leave Application](/hr/leave-application)                   | Deducts the leave days when an approved application is submitted.                     |
| [Leave Adjustment](/hr/hr/leave-management/leave-adjustment) | Adds or deducts the adjusted days.                                                    |
| [Leave Encashment](/hr/leave-encashment)                     | Deducts the encashed days.                                                            |
| [Compensatory Leave Request](/hr/compensatory-leave-request) | Adds days to an existing compensatory allocation.                                     |
| Expiry                                                       | Deducts the unused days when an allocation expires, marked Is Expired.                |


Cancelling a document deletes its entries, so the balance goes back. A cancelled Compensatory Leave Request instead adds a negative entry. Each entry stores the [Employee](/hr/employee), the [Leave Type](/hr/leave-type), the transaction type and name, the days, the dates, the [Holiday List](/hr/holiday-list) and the company.

## See an employee's entries

1. Type **Leave Ledger Entry** in the search bar and open the list.
2. Filter by **Employee**, here HR-EMP-00016 Karan Malhotra, and if needed by **Leave Type** or **Transaction Type**.

Karan has four Casual Leave entries: 8 from his allocation, 2 from the adjustment, minus 2 for his approved leave on 7 and 8 December, and minus 3 for the encashment. His balance is 5.



![Leave Ledger Entry list filtered by Employee HR-EMP-00016 with the column headings and four submitted Casual Leave entries of 8, 2, minus 2 and minus 3 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-ledger-entry-01-leave-ledger-entries.png)

For a clearer view with dates and transaction names, use the [Leave Ledger](/hr/leave-ledger-report) report, or select **View Ledger** on a submitted allocation, application, adjustment or encashment.

## Undo an expiry

An expiry entry is the only kind you can cancel from the ledger, apart from adjustment entries. Cancelling it clears Expired on the allocation and gives back the unused days, for example when an allocation was expired by mistake. Entries of other documents are removed by cancelling that document.

## Troubleshooting

### Only expired allocation can be cancelled

You tried to cancel an entry that belongs to an allocation, application or encashment. Cancel that document instead, and its entries are removed.

### The balance in a report does not match the allocation

The allocation shows only the days it was created with. Adjustments, applications, encashments and expiries change the balance through their own entries. Add up the entries for the period, or open the Leave Balance report described on the [Employee Leave Balance Summary](/hr/reports/employee-leave-balance-summary) page.

## Frequently asked questions

### Can I add a ledger entry by hand to fix a balance?

New entries cannot be created from the list. To correct a balance, use a Leave Adjustment on the allocation, which records the change and its reason.

### Why is there a negative entry dated on the last day of the year?

That is an expiry entry. It is created when the next allocation of the same type is made with carry forward, or when the allocation is expired, and is dated on the day the leave lapses. Kavya Rao's 2026 Casual Leave shows one for 7.5 days on 31 December 2026.

## Related topics

- [Leave Ledger Report](/hr/leave-ledger-report)
- [Leave Allocation](/hr/leave-allocation)
- [Leave Adjustment](/hr/hr/leave-management/leave-adjustment)
- [Employee Leave Balance Summary](/hr/reports/employee-leave-balance-summary)
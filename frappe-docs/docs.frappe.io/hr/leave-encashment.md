---
title: "Leave Encashment | Frappe HR Documentation"
description: "Pay out unused leave in Frappe HR with a Leave Encashment, through the salary slip as Additional Salary or through a payment entry."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/leave-encashment"
updated: "2026-11-27"
---

Karan Malhotra at Nova Industries will not use all his 2026 Casual Leave before the year ends. The Pune plant lets staff exchange unused Casual Leave for pay at 70 USD a day, through the November payroll. Karan asks to encash 3 days, and HR creates a Leave Encashment for them.



A **Leave Encashment** pays an employee for unused days of a [Leave Type](/hr/leave-type) that has **Allow Encashment** selected. The encashed days are taken from the employee's balance, and the amount is paid with the next salary as [Additional Salary](/hr/additional-salary), or separately through a payment entry.

## Before you begin

- The leave type allows encashment and has an **Earning Component**, here Leave Encashment for Casual Leave.
- The employee has a submitted [Salary Structure Assignment](/hr/salary-structure-assignment) on the encashment date, with a **Leave Encashment Amount Per Day**, here 70. If it is empty, the amount on the [Salary Structure](/hr/salary-structure) is used.
- The employee has a submitted [Leave Allocation](/hr/leave-allocation) of the leave type on the encashment date, and a [Leave Period](/hr/leave-period) exists.

## Create a Leave Encashment

1. In the **Leaves** workspace, select **Leave Encashment**, and select **Add Leave Encashment**.
2. Select the **Employee**, here HR-EMP-00016 Karan Malhotra, the **Leave Period**, here 2026, and the **Leave Type**, here Casual Leave.
3. Check the **Encashment Date**, which is today by default. The amount is added to the payroll that covers this date.
4. Check the **Leave Balance** and the **Actual Encashable Days**. Enter the **Encashment Days**, here 3, or leave it to encash all actual encashable days. The **Encashment Amount** is the days times the amount per day, here 210 USD.
  ![Leave Encashment for Karan Malhotra with the sidebar link, Employee HR-EMP-00016, Leave Period HR-LPR-2026-00002 and Leave Type Casual Leave, Leave Balance 8, and Actual Encashable Days 8, Encashment Days 3 and Encashment Amount 210.00 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-encashment-01-leave-encashment.png)
5. Save and submit.

The **Leave Balance** is the total allocated in the allocation, minus carried-forward days and days already taken up to the encashment date. Carried-forward days are not encashable, and days added by a [Leave Adjustment](/hr/hr/leave-management/leave-adjustment) are not counted either. Karan's balance shows 8, not 10, because 2 of his days came from an adjustment. **Actual Encashable Days** is the balance minus the leave type's Non-Encashable Leaves, capped at its Maximum Encashable Leaves.

## Pay through the salary slip

With **Pay via Payment Entry** cleared, submitting the encashment creates and submits an Additional Salary for the earning component, with the encashment date as its payroll date. It is added to the next [Salary Slip](/hr/salary-slip) processed for that date. Karan's encashment created HR-ADS-26-11-00001 for 210 USD.



![Additional Salary for Karan Malhotra with Employee and Salary Component Leave Encashment, Payroll Date 11-26-2026, Amount 210.00, and Reference Document Type Leave Encashment with Reference Document HR-ENC-2026-00001 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-encashment-02-additional-salary.png)

## Pay through a payment entry

1. Select **Pay via Payment Entry** before you submit, and enter the **Payable Account**, **Expense Account**, **Cost Center** and **Posting Date**.
2. Submit. Frappe HR posts the expense against the payable account, and the status is Unpaid.
3. Select **Create** and then **Payment**, and submit the payment entry. When the paid amount equals the encashment amount, the status changes to Paid.

## Create encashments automatically

Select **Auto Leave Encashment** under Leave Settings in [HR Settings](/hr/hr-settings). On the day after an allocation of an encashable leave type ends, a daily job creates a draft Leave Encashment for each employee who has a salary structure assignment on the last day of the allocation. Review and submit the drafts.

## Troubleshooting

### Please set Earning Component for Leave type

The leave type allows encashment but has no earning component. The default Casual Leave allows encashment without one. Select the salary component on the leave type and submit again.

### No Salary Structure assigned to Employee on the given date

The employee has no submitted salary structure assignment on or before the encashment date. Change the encashment date, or assign a salary structure first.

### Encashment Days cannot exceed Actual Encashable Days

The days entered are more than the leave type settings allow. Lower the days, or change the non-encashable or maximum encashable days on the leave type.

### The Additional Salary is still there after cancelling the encashment

The encashment does not store the link to the Additional Salary it created, so cancelling the encashment leaves the Additional Salary submitted. Open the Additional Salary list, filter Reference Document by the encashment, and cancel it before the payroll runs.

### The encashment amount is 0

The salary structure assignment and the salary structure both have no Leave Encashment Amount Per Day. Set it on the assignment for the employee.

## Frequently asked questions

### Can I encash leave in any month?

Encashment works on any date inside the allocation of the leave type. The leave period does not need to be in its last month.

### What happens to the leave balance?

The encashed days are deducted with a [Leave Ledger Entry](/hr/leave-ledger-entry), and the allocation shows them as Total Leaves Encashed. Cancelling the encashment reverses both, and the accounting entries of a payment entry encashment.

## Related topics

- [Leave Type](/hr/leave-type)
- [Additional Salary](/hr/additional-salary)
- [Payroll Entry](/hr/payroll-entry)
- [How to Sanction Leave Encashment Amount in Salary Slip](/hr/leave-management/help-articles/how-to-sanction-leave-encashment-amount-in-salary-slip)
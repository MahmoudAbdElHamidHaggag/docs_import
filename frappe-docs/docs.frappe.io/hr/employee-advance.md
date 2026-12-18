---
title: "Employee Advance | Frappe HR Documentation"
description: "Pay an employee money before a business trip in Frappe HR with an Employee Advance, then pay it, settle it in an Expense Claim, and return or deduct the rest."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/employee-advance"
updated: "2026-11-27"
---

Rohan Kulkarni, an engineer at the Nova Industries plant in Pune, travels to a customer plant in Aurangabad from 8 to 10 December 2026. His [Travel Request](/hr/travel-request) estimates 300 USD for the train, the hotel and meals. Rohan asks for that amount in advance, his approver Avery Stone approves it, and accounts pays it by wire transfer. After the trip Rohan spends only 270 USD, claims it, and returns the 30 USD that is left.



An **Employee Advance** records money that the company gives an employee before they spend it on company work. The advance is paid with a [Payment Entry](/erpnext/payment-entry), settled in an [Expense Claim](/hr/expense-claim), and any amount that is not used is returned or deducted from salary. The advance itself posts nothing to the ledger. Only the payment, the claim and the return do.

## Before you begin

- The company has a **Default Employee Advance Account** in the HR and Payroll tab of the Company, or the [Employee](/hr/employee) has an **Employee Advance Account** in the Salary section. The account must be of type **Receivable**, because the employee owes the company the money until they claim or return it. See [Chart of Accounts](/erpnext/chart-of-accounts).
- A [Mode of Payment](/erpnext/mode-of-payment) exists with a bank or cash account for the company, here Wire Transfer with Demo Bank Account - NID.
- The employee's [Department](/hr/department) has expense approvers, or the employee has an Expense Approver. Only the **Expense Approver** role can submit an advance. The **Employee** role can create and save one but cannot submit it.

## Create an Employee Advance

1. In the **Expenses** workspace, select **Employee Advance** under **Expenses &amp; Advances**, and select **Add Employee Advance**.
2. Select the **Employee**, here HR-EMP-00004 Rohan Kulkarni. The name, department and company are filled in.
3. Enter the **Purpose** and the **Advance Amount**, here 300. Mention the Travel Request ID in the purpose so that the documents can be traced.
4. Select the **Mode of Payment**, here Wire Transfer. The **Advance Account** comes from the employee's Employee Advance Account. If the employee has none and the advance is in the company currency, the company default is set when the advance is submitted.
  ![New Employee Advance with Employee Advance highlighted in the Expenses sidebar, Employee HR-EMP-00004, the purpose and Advance Amount 300.00, the empty Advance Account and Mode of Payment Wire Transfer highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employee-advance-01-new-employee-advance.png)
5. Save. The approver checks the request and submits it. The status becomes **Unpaid**.

The Currency section is collapsed for an employee who is paid in the company currency. For an advance in another currency, see [Multi Currency Advance &amp; Claim](/hr/multicurrency-employee-advance-expense-claim).

## Pay the advance

1. On the submitted advance, select **Create** and then **Payment**. A Payment Entry opens with Party Type Employee, the employee as party, the advance account in **Account Paid To** and the advance in the references.
2. Check the **Account Paid From**, here Demo Bank Account - NID, and enter the **Cheque/Reference No** and date, here NOVA-ADV-1127 on 27 November 2026.
3. Submit the payment.
  ![Submitted Payment Entry with Party HR-EMP-00004 Rohan Kulkarni, Account Paid From Demo Bank Account - NID, Account Paid To Employee Advances - NID and Paid Amount 300.00 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employee-advance-02-advance-payment-entry.png)

The advance shows the **Paid Amount** and the status **Paid**. If you pay only part of the amount, the status is **Partially Paid** and Create &gt; Payment stays available for the rest. You can also pay with a [Journal Entry](/erpnext/journal-entry): set Party Type Employee, Reference Type Employee Advance and the advance as Reference Name on the advance account row.

## Settle the advance in an Expense Claim

After the trip, select **Create** and then **Expense Claim** on the paid advance. The claim opens with the employee and the advance in its Advances table. Add the expenses and the claim allocates the advance to them. Rohan claims 270 USD, so 270 of the 300 is allocated. The [Expense Claim](/hr/expense-claim) page describes the claim.



![Paid Employee Advance for Rohan Kulkarni with the Paid status, the Create menu open with Expense Claim and Return highlighted, and Paid Amount 300.00 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employee-advance-03-paid-advance-create-menu.png)

## Return the unused amount

1. On the advance, select **Create** and then **Return**.
2. In the **Return Advance** dialog, select the **Bank/Cash Account** that receives the money, here Demo Bank Account - NID. Leave it blank to use the account of the advance's Mode of Payment, or the company's Default Cash Account.
  ![Return Advance dialog over the Employee Advance with Bank/Cash Account Demo Bank Account - NID and the Create button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employee-advance-04-return-advance-dialog.png)
3. Select **Create**. A Journal Entry opens with the unclaimed amount, here 30 USD, credited to the advance account and debited to the bank account.
4. Enter the reference number and date and submit the journal entry.

The advance now shows the **Claimed Amount** and the **Returned Amount**, and the status **Partly Claimed and Returned**.



![Employee Advance with the status Partly Claimed and Returned highlighted, and Advance Amount 300.00, Paid Amount 300.00, Pending Amount 0.00, Claimed Amount 270.00 and Returned Amount 30.00 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-employee-advance-05-partly-claimed-and-returned.png)

## Deduct the unused amount from salary

Select **Repay Unclaimed Amount from Salary** on the advance before you submit it. When the employee has an unclaimed balance, select **Create** and then **Deduction from Salary**. It creates an [Additional Salary](/hr/additional-salary) for the amount, which the next [Salary Slip](/hr/salary-slip) deducts. The deductions you schedule for one advance cannot be more than its paid amount minus its claimed amount.

## Statuses

| Status                      | Meaning                                               |
| --------------------------- | ----------------------------------------------------- |
| Draft                       | Saved, not submitted.                                 |
| Unpaid                      | Submitted, nothing paid.                              |
| Partially Paid              | Part of the advance amount is paid.                   |
| Paid                        | The full advance amount is paid.                      |
| Claimed                     | The full paid amount is allocated in Expense Claims.  |
| Returned                    | The full paid amount is returned or deducted.         |
| Partly Claimed and Returned | Part is claimed and the rest is returned or deducted. |
| Cancelled                   | The advance is cancelled.                             |


The **Pending Amount** on the form shows the amount of the employee's earlier advances that is still unpaid. To see all advances and their balances, use the [Employee Advance Summary](/hr/reports/employee-advance-summary) report.

## Troubleshooting

### Employee advance account should be of type Receivable

The Advance Account, or the company's Default Employee Advance Account, has another account type. Open the account in the Chart of Accounts and set Account Type to Receivable. If a payment was already made while the account was Payable, cancel that payment, correct the account and pay again.

### Advance Account is mandatory

The employee has no Employee Advance Account and the company has no Default Employee Advance Account. Set one of them, then submit the advance again.

### Please set the Advance Account here or in the employee

The advance is in a currency other than the company currency, and the company default is used only for the company currency. Select an advance account in that currency on the advance, or set it as the Employee Advance Account of the employee.

### The employee cannot submit the advance

The Employee role can only create and save advances. The approver, with the Expense Approver role, submits them. To change this, edit Employee Advance in [Role Permissions Manager](/erpnext/role-based-permissions).

## Frequently asked questions

### What happens to the payment when I cancel an advance?

By default, the payment must be cancelled first. Select **Unlink Payment on Cancellation of Employee Advance** in the Expenses tab of [HR Settings](/hr/hr-settings) to keep the payment and only remove its link to the advance.

### Can one advance be paid in several payments?

Each Payment Entry against the advance is recorded separately, and the status stays Partially Paid until the full amount is paid. An Expense Claim shows one advance row for each payment.

### Where does the advance appear in the accounts?

The payment debits the advance account with the employee as party. The Expense Claim and the return credit it. The balance per employee shows in the Accounts Receivable report and the General Ledger.

## Related topics

- [Expense Claim](/hr/expense-claim)
- [Multi Currency Advance &amp; Claim](/hr/multicurrency-employee-advance-expense-claim)
- [Travel Request](/hr/travel-request)
- [Employee Advance Summary](/hr/reports/employee-advance-summary)
---
title: "Expense Claim | Frappe HR Documentation"
description: "Reimburse employees in Frappe HR with an Expense Claim: add expenses, settle advances, get approval, book the expense and pay the employee."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/expense-claim"
updated: "2026-11-27"
---

Rohan Kulkarni, an engineer at the Nova Industries plant in Pune, is back from a customer visit in Aurangabad. Before the trip he received an advance of 300 USD. He spent 120 USD on train tickets, 120 USD on the hotel and 30 USD on meals. On 11 December 2026 he claims the 270 USD, settles it against his advance, and his approver Avery Stone approves the claim.



An **Expense Claim** records money that an employee spent on behalf of the company and asks for it back. When it is approved and submitted, it books each expense to its expense account and the amount owed to the employee to a payable account. Any [Employee Advance](/hr/employee-advance) that the employee received is deducted, and the rest is paid with a [Payment Entry](/erpnext/payment-entry).

## Before you begin

- Each **Expense Claim Type**, such as Travel or Food, has a default expense account for your company in its Accounts table. Create and edit the types from the Expenses workspace.
- The company has a **Default Expense Claim Payable Account** in the HR and Payroll tab of the Company, here Expense Claims Payable - NID. See [Chart of Accounts](/erpnext/chart-of-accounts).
- The approver is set as the employee's Expense Approver, or as an expense approver of the employee's [Department](/hr/department), and has the Expense Approver role.
- Check the expense settings in the Expenses tab of [HR Settings](/hr/hr-settings): whether an approver is mandatory, whether approvers can approve their own claims, and whether claims can be in another currency.

## Create an Expense Claim

1. In the **Expenses** workspace, select **Expense Claim** under **Expenses &amp; Advances**, and select **Add Expense Claim**. To settle an advance, you can instead select **Create** and then **Expense Claim** on the paid advance.
2. Select the **From Employee**, here HR-EMP-00004 Rohan Kulkarni. The **Expense Approver** is filled in from the [Employee](/hr/employee), here Avery Stone. The list offers the employee's approver and the approvers of their department.
3. In **Expenses**, add one row for each expense with the **Expense Date**, **Expense Claim Type**, **Description** and **Amount**. Rohan adds two Travel rows of 120 and a Food row of 30.
  ![New Expense Claim with Expense Claim highlighted in the Expenses sidebar, From Employee HR-EMP-00004 and Expense Approver Avery Stone highlighted, and the Expenses table with Travel 120, Travel 120 and Food 30 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-expense-claim-01-new-expense-claim.png)
4. Expand **Taxes &amp; Charges** if the expenses include tax that you book to a tax account.
5. In the **Accounting** tab, check the **Payable Account** and the **Cost Center**. Each expense row needs a cost center. Select a [Project](/erpnext/project) or a [Task](/erpnext/tasks) in the More Info tab to add the claim to the project's costs.
6. Save.

## Settle an advance in the claim

The **Advances** table, under **Advance Payments**, lists the employee's paid advances that are not fully claimed. Enter the **Allocated Amount** for each advance. Rohan allocates 270 of his 300 USD advance. The totals show the **Total Sanctioned Amount**, the **Total Advance Amount** and the **Grand Total**, which is the amount still to pay to the employee. Here it is 0.



![Saved Expense Claim with the Advances table highlighted, showing HR-EAD-2026-00001 with Advance Paid 300.00, Unclaimed Amount 300.00 and Allocated Amount 270.00, and the Total Sanctioned Amount 270.00 and Total Advance Amount 270.00 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-expense-claim-02-advances-and-totals.png)

A claim created from a paid advance has **Is Paid** selected, so it asks for a [Mode of Payment](/erpnext/mode-of-payment), here Wire Transfer. With Is Paid, the claim pays any amount that the advances do not cover from that mode's account when you submit it. Clear Is Paid to pay the employee later with a Payment Entry. The employee returns the unused 30 USD from the advance itself.

## Approve and submit the claim

1. The approver opens the claim and checks each row. They can lower the **Sanctioned Amount** of a row. It cannot be more than the claimed amount.
2. Set **Approval Status** to **Approved**, or to **Rejected** with a comment that explains why.
3. Submit.
  ![Submitted Expense Claim for Rohan Kulkarni with the Paid status highlighted, Expense Approver Avery Stone and Approval Status Approved highlighted, and the expenses and the advance row below](https://novacompanies.m.frappe.cloud/files/docs-20261126-expense-claim-03-approved-expense-claim.png)

The claim books the expenses to the accounts of their types, settles the advance, and books the rest to the payable account. Rohan's claim is fully covered by his advance, so its status is **Paid**. To see the entries, select **View** and then **Accounting Ledger**.

## Pay the employee

For a claim with the status **Unpaid**, select **Create** and then **Payment**. A Payment Entry opens for the employee with the claim in its references. You can also create one Payment Entry with Payment Type Pay, Party Type Employee and the employee, and get the employee's outstanding claims into its references to pay several claims together. Pay claims separately from salary, so that the reimbursement is not taxed as salary. A [Journal Entry](/erpnext/journal-entry) with the claim as reference also works.



To list claims that are not paid, open the **Unpaid Expense Claim** report from Reports in the Expenses sidebar.

## Statuses

| Status         | Meaning                                                            |
| -------------- | ------------------------------------------------------------------ |
| Draft          | Saved, not submitted.                                              |
| Unpaid         | Approved and submitted, with an amount still owed to the employee. |
| Partially Paid | Part of the amount owed is paid.                                   |
| Paid           | Fully paid, paid through Is Paid, or fully covered by advances.    |
| Rejected       | Submitted with Approval Status Rejected. Nothing is booked.        |
| Cancelled      | Cancelled after submission.                                        |


## Troubleshooting

### Approval Status must be 'Approved' or 'Rejected'

The claim is still Draft. The approver sets Approval Status before submitting.

### Set the default account for the Expense Claim Type

The type in a row has no default account for this company. Open the Expense Claim Type, add a row for the company in its Accounts table, and save. You can also set the account on the row of the claim.

### Row 1: Cost Center is required in the expenses table

A row has no cost center. Set the Cost Center in the Accounting tab before you add the rows, or open each row and set it.

### Self-approval for Expense Claims is not allowed

Prevent self approval is set in HR Settings and the approver is the employee who claims. Select another approver.

### You are not allowed to create or modify an Expense Claim for Employee

A user with only the Employee role can claim only for their own employee record. HR or accounts users create claims for others.

### Mode of payment is required to make a payment

Is Paid is selected, which happens when you create the claim from a paid advance. Select a Mode of Payment, or clear Is Paid.

## Frequently asked questions

### Can a claim be in another currency?

Turn on Enable Multi-Currency Expense Claims in HR Settings. The [Multi Currency Advance &amp; Claim](/hr/multicurrency-employee-advance-expense-claim) page describes the setup.

### Can I charge an expense to a department or project dimension?

Each expense row has the cost center and the [Accounting Dimensions](/erpnext/accounting-dimensions) that your company uses. The claim posts them with the expense.

### Who can approve a claim?

Any user with the Expense Approver role who is selected as the claim's approver. To give other roles access, edit Expense Claim in [Role Permissions Manager](/erpnext/role-based-permissions).

## Related topics

- [Employee Advance](/hr/employee-advance)
- [Multi Currency Advance &amp; Claim](/hr/multicurrency-employee-advance-expense-claim)
- [Travel Request](/hr/travel-request)
- [Payment Entry](/erpnext/payment-entry)
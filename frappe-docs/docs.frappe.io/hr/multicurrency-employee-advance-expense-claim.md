---
title: "Multi Currency Advance & Claim | Frappe HR Documentation"
description: "Pay employee advances and settle expense claims in a foreign currency in Frappe HR, with the exchange rate of each payment and the exchange gain or loss."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/multicurrency-employee-advance-expense-claim"
updated: "2026-11-27"
---

Karan Malhotra, a production manager at the Nova Industries plant in Pune, goes to a trade fair in Stuttgart, Germany. Nova keeps its books in USD, but the hotel and the entry pass cost euros. On 20 November 2026 accounts pays Karan an advance of EUR 1,000 from the company's euro bank account, at 1.08 USD for one euro. On 27 November Karan claims EUR 1,000 for the hotel and the pass, at 1.10, and the difference between the two rates is booked as an exchange gain or loss.



With multi-currency advances and claims, an [Employee Advance](/hr/employee-advance) and an [Expense Claim](/hr/expense-claim) can be in a currency other than the company currency. The advance uses the exchange rate of its payment. The claim uses the exchange rate of its own date and books the difference in a journal entry. This builds on [Multi Currency Accounting](/erpnext/multi-currency-accounting) in ERPNext.

## Before you begin

- The company has an **Exchange Gain/Loss Account** in the Accounts tab of the Company.
- Exchange rates exist for the dates, in [Currency Exchange](/erpnext/currency-exchange) or from the exchange rate provider. Nova has EUR to USD at 1.08 on 20 November and 1.10 on 27 November 2026.
- The accounts in the foreign currency exist in the [Chart of Accounts](/erpnext/chart-of-accounts). Nova uses:
  | Account                          | Type            | Used for                        |
  | -------------------------------- | --------------- | ------------------------------- |
  | Employee Advances EUR - NID      | Receivable, EUR | The advance                     |
  | Demo Bank EUR - NID              | Bank, EUR       | Paying the advance              |
  | Travel Expenses EUR - NID        | Expense, EUR    | The expenses                    |
  | Expense Claims Payable EUR - NID | Payable, EUR    | The amount owed to the employee |
  
- An **Expense Claim Type** uses the euro expense account, here Travel - EUR. A type that books to a USD account cannot take a EUR expense.
- A [Mode of Payment](/erpnext/mode-of-payment) uses the euro bank account, here Wire Transfer EUR.

## Turn on multi-currency claims

Open [HR Settings](/hr/hr-settings), go to the **Expenses** tab, select **Enable Multi-Currency Expense Claims** and save. While it is cleared, every Expense Claim is in the company currency.



![HR Settings with the Expenses tab highlighted and Enable Multi-Currency Expense Claims selected and highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-multi-currency-01-enable-multi-currency.png)

## Create the advance in the foreign currency

1. Create an Employee Advance and select the **Employee**, here HR-EMP-00016 Karan Malhotra.
2. Expand **Currency** and select the **Currency**, here EUR. It is filled in from the employee's Salary Currency, and you can change it for one advance.
3. Enter the **Purpose** and the **Advance Amount**, here 1,000.
4. Select the **Advance Account** in the same currency, here Employee Advances EUR - NID, and the **Mode of Payment**, here Wire Transfer EUR. For an employee who is always paid in this currency, set the account as the **Employee Advance Account** on the [Employee](/hr/employee) so that it is filled in.
  ![New Employee Advance with Employee HR-EMP-00016, Currency EUR, Advance Amount 1,000.00, Advance Account Employee Advances EUR - NID and Mode of Payment Wire Transfer EUR highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-multi-currency-02-eur-employee-advance.png)
5. Save and submit.

## Pay the advance

Select **Create** and then **Payment** on the advance. The Payment Entry pays from the euro bank account to the euro advance account and takes the exchange rate of its posting date, here 1.08. Karan's EUR 1,000 is 1,080 USD in the company currency. This payment rate, and not a rate on the advance, is the rate the claim compares against.



![Submitted Payment Entry with Account Paid From Demo Bank EUR - NID and Account Paid To Employee Advances EUR - NID in EUR highlighted, and Paid Amount EUR 1,000.00, Source Exchange Rate 1.08 and Paid Amount USD 1,080.00 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-multi-currency-03-eur-payment-entry.png)

When an advance is paid in several payments, each payment keeps its own exchange rate.

## Claim the expenses

1. On the paid advance, select **Create** and then **Expense Claim**. The claim opens in the advance's currency with the advance in the Advances table.
2. Add the expenses with the euro type, here Travel - EUR for the hotel, 650, and the trade fair pass, 350.
3. In the Accounting tab, select a **Payable Account** in the claim currency, here Expense Claims Payable EUR - NID. The claim fills in the company's payable account only for claims in the company currency.
4. The claim takes the exchange rate of its posting date, here 1.10. Each advance row shows the Payment Entry it comes from and that payment's exchange rate.
  ![Submitted Expense Claim for Karan Malhotra with the Paid status highlighted, the Expenses table with Travel - EUR rows of 650.00 and 350.00 highlighted, and the Advances table with HR-EAD-2026-00002 and Allocated Amount 1,000.00 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-multi-currency-04-eur-expense-claim.png)
5. The approver sets Approval Status to Approved and submits the claim.

## Exchange gain or loss

For each advance row, the claim compares the allocated amount at the claim rate with the same amount at the payment rate. Karan's EUR 1,000 is 1,100 USD at the claim rate and 1,080 USD at the payment rate, so the difference is 20 USD. On submit, the claim shows the **Total Exchange Gain/Loss** and creates a [Journal Entry](/erpnext/journal-entry) of type **Exchange Gain Or Loss**. It posts the difference between the claim's payable account and the company's Exchange Gain/Loss Account, with no amount in the foreign currency.



![Journal Entry with Entry Type Exchange Gain Or Loss highlighted, and the Accounting Entries for Expense Claims Payable EUR - NID with party HR-EMP-00016 and Exchange Gain/Loss - NID, with Total Debit and Total Credit 20.00 USD highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-multi-currency-05-exchange-gain-loss-journal.png)

To open the journal from the claim, select **View** and then **Exchange Gain/Loss Journals**. To revalue open foreign-currency balances at month end, use [Exchange Rate Revaluation](/erpnext/exchange-rate-revaluation).

## Troubleshooting

### Employee has accounting entries in currency EUR

An employee's entries on one account type must use one currency. The claim's Payable Account is in USD, but the employee already has EUR entries. Select a payable account in EUR in the Accounting tab of the claim.

### Employee Advance can only be claimed in an Expense Claim of the same currency

The claim currency is not the advance currency. Create the claim from the advance with Create &gt; Expense Claim, or set the claim currency to the advance currency.

### Advance Account currency should be same as Salary Currency of Employee

The Advance Account is in another currency than the advance. Select an advance account in the advance's currency.

### Please set the Advance Account here or in the employee

The company's Default Employee Advance Account is used only for advances in the company currency. Select the foreign-currency advance account on the advance or on the employee.

### The advance and payable accounts keep a small company-currency balance

The claim settles the advance at the claim rate, and the gain or loss journal posts the difference to the payable account. After a fully settled claim, the advance account and the payable account can each show the difference, here 20 USD, with a zero euro balance. Check both accounts for the employee in the General Ledger, and ask your accountant to clear the balance with a journal entry.

## Frequently asked questions

### Which exchange rate does the claim use for the advance?

The rate of the Payment Entry that paid it, shown on each advance row. The claim's own rate applies to the expenses.

### Do employees in the company currency need any change?

Their advances and claims work as before. Multi-currency fields stay collapsed when the currency is the company currency.

## Related topics

- [Employee Advance](/hr/employee-advance)
- [Expense Claim](/hr/expense-claim)
- [Multi Currency Accounting](/erpnext/multi-currency-accounting)
- [Exchange Rate Revaluation](/erpnext/exchange-rate-revaluation)
---
title: "Travel Request | Frappe HR Documentation"
description: "Record an employee's business trip in Frappe HR with a Travel Request: purpose, funding, itinerary, lodging and estimated costs, before you pay an advance."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/travel-request"
updated: "2026-11-27"
---

Rohan Kulkarni, an engineer at the Nova Industries plant in Pune, must help a customer start up the press line that Nova delivered to their plant in Aurangabad. He will travel by train on 8 December 2026, stay two nights near the plant and come back on 10 December. Before HR books anything or pays him an advance, Rohan records the trip, the hotel and the expected costs in a Travel Request.



A **Travel Request** records a planned business trip: why the employee travels, who pays, each leg of the journey, where they stay and what it should cost. It is a record for planning and approval. It does not create an [Employee Advance](/hr/employee-advance) or an [Expense Claim](/hr/expense-claim) by itself.

## Before you begin

- The purpose exists in **Purpose of Travel**, here Customer Visit. Create it from the Travel section of the Expenses workspace.
- The expense types for the costing exist in **Expense Claim Type**, here Travel.
- Your role can create Travel Requests. By default only the System Manager role has access, and no role can submit. Add HR User, Employee and the approving role, with Submit for approvers, in [Role Permissions Manager](/erpnext/role-based-permissions).
- The [Employee](/hr/employee) is Active and has a [Department](/hr/department), so that the right people review the trip.

## Create a Travel Request

1. In the **Expenses** workspace, select **Travel Request** under **Travel**, and select **Add Travel Request**.
2. Select the **Travel Type**, here Domestic, and the **Travel Funding**, here Require Full Funding. The other choices are Fully Sponsored, and Partially Sponsored, Require Partial Funding.
3. Select the **Purpose of Travel**, here Customer Visit. For a sponsored trip, enter the **Details of Sponsor** and attach the **Copy of Invitation/Announcement**.
4. Expand **Employee Details** and select the **Employee**, here HR-EMP-00004 Rohan Kulkarni. The contact number, email, date of birth and passport number are filled in from the employee. Enter an identification document if the trip needs one.
5. In **Travel Itinerary**, add one row for each leg, here Pune to Aurangabad and back.
6. In **Costing**, add the expected costs by **Expense Type** with the **Sponsored Amount**, **Funded Amount** and **Total Amount**, here 120 for the train and 180 for the hotel.
  ![New Travel Request with the Travel Request link under Travel in the sidebar, Travel Type Domestic, Travel Funding Require Full Funding and Purpose of Travel Customer Visit, the Travel Itinerary with two train legs, and the Costing table with 120 and 180 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-travel-request-01-new-travel-request.png)
7. Save.

## Fill in an itinerary row

Open a row of the itinerary to enter all its details. For Rohan's first leg, HR records the departure and arrival times, his vegetarian meal preference, an advance of 300 and a hotel near the customer plant for 8 to 10 December.



![Editing Row 1 of the itinerary with Travel From Pune, Travel To Aurangabad and Mode of Travel Train highlighted, Travel Advance Required with Advance Amount 300 highlighted, and Lodging Required with the preferred area and check-in and check-out dates highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-travel-request-02-itinerary-row.png)

| Field                                   | What to enter                                                                                                                   |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Travel From, Travel To, Mode of Travel  | The leg of the journey. The modes are Flight, Train, Taxi and Rented Car.                                                       |
| Departure Datetime, Arrival Datetime    | When the leg starts and ends.                                                                                                   |
| Meal Preference                         | Vegetarian, Non-Vegetarian, Gluten Free or Non Diary.                                                                           |
| Travel Advance Required, Advance Amount | Whether the employee needs money before the trip, and how much. This is a note for the approver; it does not create an advance. |
| Lodging Required                        | Shows the preferred area and the check-in and check-out dates.                                                                  |


## Pay the advance and claim the expenses

When the trip is approved, create an [Employee Advance](/hr/employee-advance) for the amount in the request, here 300 USD for Rohan, and pay it with a [Payment Entry](/erpnext/payment-entry) through a [Mode of Payment](/erpnext/mode-of-payment). After the trip, the employee claims the actual costs in an [Expense Claim](/hr/expense-claim) and settles the advance in it. For a trip abroad, see [Multi Currency Advance &amp; Claim](/hr/multicurrency-employee-advance-expense-claim). Mention the Travel Request ID in the purpose of the advance so that the documents can be traced, as Nova did with HR-TRQ-2026-00001.



Trips in a company vehicle are recorded in a [Vehicle Log](/hr/vehicle-log) instead, with the fuel and service costs.

## Troubleshooting

### Does not have doctype access via role permission for Travel Request

The Travel Request permissions include only the System Manager role, without Submit. Open [Role Permissions Manager](/erpnext/role-based-permissions), select Travel Request, and add the roles that create, approve and submit requests.

### The employee is not active

A Travel Request can be saved only for an Active employee. Check the status on the [Employee](/hr/employee).

## Frequently asked questions

### Does ticking Travel Advance Required pay the employee?

The checkbox and the Advance Amount only record the need. Create and pay an Employee Advance separately. The Advance Amount is a text field, so it is not added up or checked against the costing.

### Can a Travel Request be charged to a cost center?

Select the **Cost Center** in the costing section, and use [Accounting Dimensions](/erpnext/accounting-dimensions) if your company tracks them. The request itself posts nothing to the ledger.

## Related topics

- [Employee Advance](/hr/employee-advance)
- [Expense Claim](/hr/expense-claim)
- [Multi Currency Advance &amp; Claim](/hr/multicurrency-employee-advance-expense-claim)
- [Employee](/hr/employee)
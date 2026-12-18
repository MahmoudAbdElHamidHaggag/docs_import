---
title: "Leave Adjustment | Frappe HR Documentation"
description: "Add or remove leave days from a submitted leave allocation in Frappe HR with a Leave Adjustment, without cancelling the allocation."
space: "Frappe HR"
url: "https://docs.frappe.io/hr/hr/leave-management/leave-adjustment"
updated: "2026-11-26"
---

Staff at the Chakan [Branch](/hr/branch) of Nova Industries get 10 days of Casual Leave in 2026, but Karan Malhotra's allocation was made with 8. HR in Pune notices this in November, after Karan has already taken some leave. Instead of cancelling the allocation and its leave applications, HR adds the 2 missing days with a Leave Adjustment.



A **Leave Adjustment** adds days to, or removes days from, a submitted [Leave Allocation](/hr/leave-allocation). The allocation itself does not change. The adjustment records the change and its reason, and a [Leave Ledger Entry](/hr/leave-ledger-entry) updates the balance.

## Before you begin

- The employee has a submitted allocation of the leave type that is current today, here Karan's Casual Leave for 2026.
- You have the HR User or HR Manager role.

## Adjust an allocation

1. Open the Leave Allocation. In the [Leaves](/hr/leaves) workspace, it is under **Leave Allocations**.
2. Select **Actions** and then **Adjust Allocation**.
  ![Submitted Leave Allocation of Karan Malhotra for Casual Leave with 8 days, and the Actions menu with Adjust Allocation highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-adjustment-01-adjust-allocation-action.png)
3. In the dialog, select the **Adjustment Type**, here Allocate to add days or Reduce to remove them. Enter the **Leaves To Adjust**, here 2, and check the **Posting Date**.
4. Enter the **Reason for Adjustment**, and select **Adjust Leaves**.
  ![Leave Adjustment dialog with Adjustment Type Allocate, Leaves To Adjust 2, Posting Date and Reason for Adjustment highlighted, and the Adjust Leaves button highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-adjustment-02-leave-adjustment-dialog.png)

Frappe HR creates and submits the Leave Adjustment. It shows the **Allocated Leaves** of the allocation, here 8, and the **Leaves After Adjustment**, here 10.



![Submitted Leave Adjustment HR-LAD-2026-00001 with Adjustment Type Allocate and Leaves to Adjust 2 highlighted, and Allocation to Adjust HR-LAL-2026-00082 with Allocated Leaves 8 and Leaves After Adjustment 10 highlighted](https://novacompanies.m.frappe.cloud/files/docs-20261126-leave-adjustment-03-leave-adjustment-submitted.png)

Select **View Ledger** on the adjustment to see the ledger entry, or **View Leave Balance** on the allocation to see the new balance. The adjustment is also listed in the connections of the allocation.

## Create an adjustment from the list

You can also open the Leave Adjustment list and add an adjustment. Select the **Employee**, the **Leave Type** and the **Posting Date**. The allocation that covers the posting date is filled in as **Allocation to Adjust**. Then enter the type, the days and the reason, and save and submit.

## Rules for adjustments

| Rule                          | What happens                                                                                                                                          |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| One adjustment per allocation | An allocation can have one submitted adjustment. To change it, cancel and amend that adjustment.                                                      |
| Allocate                      | The allocated days plus the adjustment cannot be more than the Maximum Leave Allocation Allowed per Leave Period of the [Leave Type](/hr/leave-type). |
| Reduce                        | The days cannot be more than the employee's balance on the posting date.                                                                              |
| Cancel                        | Cancelling the adjustment reverses its ledger entry.                                                                                                  |


## Troubleshooting

### Adjust Allocation is not in the Actions menu

The menu shows it only for a submitted allocation that is not expired and whose dates include today. An allocation is marked expired when the next allocation of the same type is created with carry forward, for example by a [Leave Policy Assignment](/hr/leave-policy-assignment) or the [Leave Control Panel](/hr/leave-control-panel) for next year. In that case, create the adjustment from the Leave Adjustment list.

### Leave Adjustment for this allocation already exists

The allocation already has a submitted adjustment. Open it, cancel it, and amend it with the total change.

### Reduction is more than the available leave balance

The employee has already used some of the days. Reduce by no more than the balance on the posting date, or check the employee's [Leave Application](/hr/leave-application) records first.

### No leave allocation found on given date

The employee has no submitted allocation of that leave type that covers the posting date. Change the posting date or the leave type.

## Frequently asked questions

### Should I adjust or cancel the allocation?

Adjust when the allocation is right except for the number of days, especially when leave has already been taken against it. Cancel and amend the allocation when its dates or leave type are wrong. If the employee should earn the days over the year, use an [earned leave](/hr/earned-leaves) type instead.

### Does an adjustment change the allocation's total?

The Total Leaves Allocated on the allocation stays the same. The balance changes, because the adjustment adds its own ledger entry, and reports such as Leave Balance include it. The [Employee Leave Balance Summary](/hr/reports/employee-leave-balance-summary) report shows the adjusted balance of each employee.

## Related topics

- [Leave Allocation](/hr/leave-allocation)
- [Leave Ledger Entry](/hr/leave-ledger-entry)
- [Leave Type](/hr/leave-type)
- [Leaves](/hr/leaves)
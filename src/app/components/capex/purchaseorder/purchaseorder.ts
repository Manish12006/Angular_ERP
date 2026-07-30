import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-purchaseorder',
  imports: [],
  templateUrl: './purchaseorder.html',
  styleUrl: './purchaseorder.scss',
})
export class Purchaseorder {
  purchaseOrderForm = new FormGroup({
  poId: new FormControl(0),
  poCode: new FormControl('', Validators.required),
  purchaseRequisitionId: new FormControl(0, Validators.required),
  quotationId: new FormControl(0, Validators.required),
  vendorId: new FormControl(0, Validators.required),
  vendorCode: new FormControl(''),
  requestedBy: new FormControl(0, Validators.required),
  requiredTillDate: new FormControl<Date | null>(null, Validators.required),
  orderDate: new FormControl<Date | null>(null, Validators.required),
  approvalStatus: new FormControl('', Validators.required),
  amount: new FormControl(0, [Validators.required, Validators.min(1)]),
  approvedBy: new FormControl(0),
  approveAt: new FormControl<Date | null>(null),
  isActive: new FormControl(1),
  createdAt: new FormControl<Date | null>(null),
  modifiedAt: new FormControl<Date | null>(null),
  createdBy: new FormControl(0),
  modifiedBy: new FormControl(0)
});
}

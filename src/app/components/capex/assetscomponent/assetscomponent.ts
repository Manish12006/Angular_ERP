import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { AssetsService } from './assets-service';
import { AssetsCreatedRequestDTO, AssetsItem, AssetsUpdateRequestDTO } from './iasset-s';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PageHeader } from "../page-header/page-header";
import { ConfirmModal } from "../confirm-model/confirm-model";
import { Modal } from 'bootstrap';
import { DateUtils } from '../date-utils';


@Component({
  selector: 'app-assetscomponent',
  imports: [ReactiveFormsModule, CommonModule, PageHeader, ConfirmModal],
  templateUrl: './assetscomponent.html',
  styleUrl: './assetscomponent.scss',
})
export class Assetscomponent implements OnInit {


  //flag
  isEditMode = signal(false);
  isSubmitting = signal(false);

  //service
  assetsService = inject(AssetsService);
  @ViewChild(ConfirmModal) confirmModal!: ConfirmModal;

  //data

  assetsData = signal<AssetsItem[]>([]);
  assetForm = new FormGroup({
    assetId: new FormControl(0),
    assetCode: new FormControl(""),
    assetName: new FormControl(""),
    capexRequestId: new FormControl(0),
    purchaseOrderId: new FormControl(0),
    grnId: new FormControl(0),
    vendorId: new FormControl(0),
    departmentId: new FormControl(0),
    purchaseDate: new FormControl(''),
    purchaseCost: new FormControl(0),
    status: new FormControl("")
  })
  ngOnInit(): void {
    this.readAll();
  }
  //event handlers

  openCreateForm() {
    this.isEditMode.set(false);
    this.ResetForm();
    Modal.getOrCreateInstance("#AssetsModal").show()
  }

  openEditForm(data: AssetsItem) {
    this.isEditMode.set(true);
    this.assetForm.patchValue({
      assetId: data.assetId ?? 0,
      assetCode: data.assetCode ?? 0,
      assetName: data.assetName ?? 0,
      capexRequestId: data.capexRequestId ?? 0,
      purchaseOrderId: data.purchaseOrderId ?? 0,
      grnId: data.grnId ?? 0,
      vendorId: data.vendorId ?? 0,
      departmentId: data.departmentId ?? 0,
      purchaseDate: DateUtils.toInputDate(data.purchaseDate),
      purchaseCost: data.purchaseCost ?? 0,
      status: data.status ?? 0
    })
    Modal.getOrCreateInstance("#AssetsModal").show()
  }

  openDeleteForm(data:AssetsItem) {
   this.confirmModal.open('Payment Item', data.assetName ?? '',
      () => this.Delete(data.assetId)
    );
  }

  ResetForm() {
    this.assetForm.reset({
      assetId: 0,
      assetCode: "",
      assetName: "",
      capexRequestId: 0,
      purchaseOrderId: 0,
      grnId: 0,
      vendorId: 0,
      departmentId: 0,
      purchaseDate: new Date().toISOString().split('T')[0],
      purchaseCost: 0,
      status: ""
    })
  }

  onSubmit() {
    if(this.assetForm.invalid)
    {
      this.assetForm.markAsTouched();
      console.log("pls fill the all info.");
      return;
    }

    let data: AssetsUpdateRequestDTO = {
      assetId: this.assetForm.controls.assetId.value ?? 0,
      assetCode: this.assetForm.controls.assetCode.value ?? "",
      assetName: this.assetForm.controls.assetName.value ?? "",
      capexRequestId: this.assetForm.controls.capexRequestId.value ?? 0,
      purchaseOrderId: this.assetForm.controls.purchaseOrderId.value ?? 0,
      grnId: this.assetForm.controls.grnId.value ?? 0,
      vendorId: this.assetForm.controls.vendorId.value ?? 0,
      departmentId: this.assetForm.controls.departmentId.value ?? 0,
      purchaseDate: this.assetForm.controls.purchaseDate.value!,
      purchaseCost: this.assetForm.controls.purchaseCost.value ?? 0,
      status: this.assetForm.controls.status.value ?? ""
    }
    if(data.assetId == 0){
      this.Create(data);
    }
    else{
      this.Update(data);
    }
    Modal.getOrCreateInstance("#AssetsModal").hide()


  }

  //database functions

  Create(data: AssetsCreatedRequestDTO) {
    this.assetsService.create(data).subscribe({
      next: res => {
        if (!res.success) {
          console.log(res.message ?? "Unable to create asset");
        }
        console.log(res.message ?? "Assets has been created");
        this.readAll();
      },
      error: err => {
        console.log(err + "Unable to create asset");
      }
    })
  }

  Update(data: AssetsUpdateRequestDTO) {
    this.assetsService.update(data).subscribe({
      next: res => {
        if (!res.success) {
          console.log(res.message + "Unable to update asset");
        }
        console.log(res.message ?? "Assets has been updated");
        this.readAll();
      },
      error: err => {
        console.log(err + "Unable to update asset");
      }
    })
  }

  Delete(id: number) {
    this.assetsService.delete(id).subscribe({
      next: res => {
        if (!res.success) {
          console.log(res.message + "Unable to delete asset");
        }
        console.log(res.message ?? "Assets has been deleted");
        this.readAll();
      },
      error: err => {
        console.log(err + "Unable to delete asset");
      }
    })
  }

  readAll() {
    this.assetsService.readAll().subscribe({
      next: res => {
        if (!res.success) {
          console.log(res.message + "Unable to read assets");
        }
          this.assetsData.set(res.data ??  []);
      },
      error: err => {
        console.log(err + "Unable to read assets");
      }
    })
  }

}

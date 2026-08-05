import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Purchaseorderservice } from './purchaseorderservice';
import { CommonModule } from '@angular/common';
import { PurchaseOrderItem } from '../purchase-order-item/purchase-order-item';
import { purchaseorderDTO } from './purchaseorderinterface';

declare var bootstrap: any;

@Component({
  selector: 'app-purchaseorder',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './purchaseorder.html',
  styleUrl: './purchaseorder.scss',
})



export class Purchaseorder  implements OnInit {

  //flags


  //form
  purchaseForm = new FormGroup({
  poCode: new FormControl('', Validators.required),
  purchaseRequisitionId: new FormControl(0, Validators.required),
  quotationId: new FormControl(0, Validators.required),
  vendorId: new FormControl(0, Validators.required),
  status: new FormControl('', Validators.required)
});

  //service
  purchaseorderservice=inject(Purchaseorderservice);
  

  //data
  purchaseData=signal<purchaseorderDTO[]>([]);

  ngOnInit(): void {
    this.readAll();
  }

  //event handlers

  //database functions

 Create(data:Purchaseorder)
  {
    this.purchaseorderservice.Create(data).subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to create purchase order");
       }
      },
      error:err=>{
        console.log(err + "Unable to create purchase order");
      }
    })
  }

  Update(data:Purchaseorder)
  {
    this.purchaseorderservice.Update(data).subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to update purchase order");
       }
      },
      error:err=>{
        console.log(err + "Unable to update purchase order");
      }
    })
  } 
  Delete(id:number)
  {
    this.purchaseorderservice.Delete(id).subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to delete purchase order");
       }
      },
      error:err=>{
        console.log(err + "Unable to delete purchase order");
      }
    })
  }

  readAll()
  {
    this.purchaseorderservice.readAll().subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to read purchase orders");
       }
       this.purchaseData.set(res.data ?? []);
      },
      error:err=>{
        console.log(err + "Unable to read purchase orders");
      }
    })
  }

}
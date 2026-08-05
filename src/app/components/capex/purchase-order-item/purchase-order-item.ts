import { Component, inject, OnInit, signal } from '@angular/core';
import { POIService } from './poiservice';
import { POItem, POItemCreatedRequestDTO } from './ipurchase-order-item';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-purchase-order-item',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './purchase-order-item.html',
  styleUrl: './purchase-order-item.scss',
})
export class PurchaseOrderItem implements OnInit {
ViewItems(arg0: any) {
throw new Error('Method not implemented.');
}
  //flag

  //service
  poiservice=inject(POIService);

  //data

  // poiData=signal<POItemCreatedRequestDTO[]>([]);
poiData = signal<POItem[]>([]);

  ngOnInit(): void {
    this.readAll();
  }
  //event handlers

  //database functions
 
  Create(data:POItemCreatedRequestDTO)
    {
      this.poiservice.create(data).subscribe({
        next:res=>{
         if(!res.success)
         {
           console.log(res.message + "Unable to create purchase order item");
         }
        },
        error:err=>{
          console.log(err + "Unable to create purchase order item");
        }
      })
    }

   Update(data:POItemCreatedRequestDTO)
    {
      this.poiservice.update(data).subscribe({
        next:res=>{
         if(!res.success)
         {
           console.log(res.message + "Unable to update purchase order item");
         }
        },
        error:err=>{
          console.log(err + "Unable to update purchase order item");
        }
      })
    }
  

  Delete(id:number)
  {
    this.poiservice.delete(id).subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to delete purchase order item");
       }
      },
      error:err=>{
        console.log(err + "Unable to delete purchase order item");
      }
    })
  }

  readAll() {
    this.poiservice.readAll().subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to read purchase order item");
       }
       else
       {
        this.poiData.set(res.data)
       }
      },
      error:err=>{
        console.log(err + "Unable to read purchase order item");
      }
    })
  } 

}
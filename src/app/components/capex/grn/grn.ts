import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { GrnService } from './grn-service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { grnCreateDTO } from './grn-interface';

@Component({
  standalone: true,
  selector: 'app-grn',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './grn.html',
  styleUrl: './grn.scss',
})
export class Grn  {
 
  //flag

  //service
  grnService=inject(GrnService);

  //data

  grnData=signal<grnCreateDTO[]>([]);
  ngOnInit(): void {
    this.readAll();
  }
  
  //event handlers

  //database functions

  Create(data:grnCreateDTO)
  {
    this.grnService.create(data).subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to create GRN");
       }
      },
      error:err=>{
        console.log(err + "Unable to create GRN");
      }
    })
  }
  
  Update(data:grnCreateDTO)
  {
    this.grnService.update(data).subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to update GRN");
       }
      },
      error:err=>{
        console.log(err + "Unable to update GRN");
      }
    })
  }

  Delete(id:number)
  {
    this.grnService.delete(id).subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to delete GRN");
       }
      },
      error:err=>{
        console.log(err + "Unable to delete GRN");
      }
    })
  }

  readAll()
  {
    this.grnService.readAll().subscribe({
      next:res=>{
        if(!res.success)
        {
          console.log(res.message + "Unable to read GRN");
        }
        else
        {
          this.grnData.set(res.data);
        }
      },
      error:err=>{
        console.log(err + "Unable to read GRN");
      }
    })
  } 
}

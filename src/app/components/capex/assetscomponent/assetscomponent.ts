import { Component, inject, OnInit, signal } from '@angular/core';
import { AssetsService } from './assets-service';
import { AssetsCreatedRequestDTO } from './iasset-s';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-assetscomponent',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './assetscomponent.html',
  styleUrl: './assetscomponent.scss',
})
export class Assetscomponent implements OnInit {


  //flag

  //service
  assetsService=inject(AssetsService);


  //data

  assetsData = signal<AssetsCreatedRequestDTO[]>([]);
  ngOnInit(): void {
    this.readAll();
  }
  

  //event handlers

  //database functions

  Create(data:AssetsCreatedRequestDTO)
  {
    this.assetsService.create(data).subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to create asset");
       }
      },
      error:err=>{
        console.log(err + "Unable to create asset");
      }
    })
  }

  Update(data:AssetsCreatedRequestDTO)
  {
    this.assetsService.update(data).subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to update asset");
       }
      },
      error:err=>{
        console.log(err + "Unable to update asset");
      }
    })
  }

  Delete(id:number)
  {
    this.assetsService.delete(id).subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to delete asset");
       }
      },
      error:err=>{
        console.log(err + "Unable to delete asset");
      }
    })
  }

  readAll() {
    this.assetsService.readAll().subscribe({
      next:res=>{
       if(!res.success)
       {
         console.log(res.message + "Unable to read assets");
       }
       else
       {
        this.assetsData.set(res.data);
       }
      },
      error:err=>{
        console.log(err + "Unable to read assets");
      }
    })
  } 

}

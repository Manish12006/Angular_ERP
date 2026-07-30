import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Accountservice } from '../../../services/master/accountservice';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-accountmaster',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './accountmaster.html',
  styleUrl: './accountmaster.scss',
})
export class Accountmaster {
    constructor(private accserv:Accountservice){
      
    }

    page=new FormGroup({
      PageNum:new FormControl(1),
      PageSize:new FormControl(5)
    });



    allaccounts:any;
    getaccounts()
    {
      console.log("Button Clicked");
      const pageNum = this.page.value.PageNum ?? 1;
      const pageSize = this.page.value.PageSize ?? 10;
      this.accserv.getaccounts(pageNum,pageSize).subscribe({
        next: res => {
    console.log(res);
    this.allaccounts = res.data;
},
        error:err=>{
          console.log(err);
        }
      })
    }

}

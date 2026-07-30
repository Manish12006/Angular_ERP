import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Accountservice } from '../../../services/master/accountservice';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-accountmaster',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './accountmaster.html',
  styleUrl: './accountmaster.scss',
})
export class Accountmaster implements OnInit{
    constructor(private accserv:Accountservice,private cd:ChangeDetectorRef){
      
    }

    ngOnInit(): void {
        this.getaccounts();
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
    this.cd.detectChanges();
},
        error:err=>{
          console.log(err);
        }
      })
    }

}

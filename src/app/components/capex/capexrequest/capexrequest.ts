import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Capexservice } from '../../../services/capex/capexservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-capexrequest',
  imports: [CommonModule,FormsModule],
  templateUrl: './capexrequest.html',
  styleUrl: './capexrequest.scss',
})
export class Capexrequest implements OnInit {
  constructor(private capserv : Capexservice, private cd : ChangeDetectorRef)
  {
   
  }

  ngOnInit(): void {
     this.getCapex();
  }

  page = 1;
  pagesize = 5;

  allcapex:any;
  getCapex(){

    console.log("Called immediately");

    this.capserv.getCapex(this.page, this.pagesize).subscribe({
      next:res=>{
          console.log("Requested pageSize:", this.pagesize);
  console.log("Returned records:", res.data.length);
        this.allcapex = res.data;
        this.cd.detectChanges();
      },
      error:err=>{
        console.log(err);
      }
    })
  }
  nextPage() {
  this.page++;
  this.getCapex();
}

previousPage() {
  if (this.page > 1) {
    this.page--;
    this.getCapex();
  }
}
}

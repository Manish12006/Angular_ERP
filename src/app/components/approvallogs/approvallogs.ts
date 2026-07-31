import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApprovallogsService } from '../../services/approvallogs/approvallogs.service';
@Component({
  selector:'app-approvallogs',
  imports:[CommonModule,FormsModule],
  templateUrl:'./approvallogs.html',
  styleUrl:'./approvallogs.scss',
})
export class Approvallogs implements OnInit {

constructor(private approvallogservice:ApprovallogsService, private cd:ChangeDetectorRef){}

ngOnInit():void{
this.GetApprovalLogs();
}

page=1;
pagesize=5;

allApprovalLogs:any[]=[];


// GET
GetApprovalLogs(){

this.approvallogservice.getApprovalLogs(this.page,this.pagesize).subscribe({

next:(res:any)=>{

this.allApprovalLogs=res.data;
this.cd.detectChanges();

},

error:(err:any)=>{
console.log(err);
}

});

}


// POST
SaveApprovalLog(data:any){

this.approvallogservice.SaveApprovalLog(data).subscribe({

next:(res:any)=>{

alert("Approval Log Added");
this.GetApprovalLogs();

},

error:(err:any)=>{
console.log(err);
}

});

}


// PUT
UpdateApprovalLog(id:number,data:any){

this.approvallogservice.UpdateApprovalLog(id,data).subscribe({

next:(res:any)=>{

alert("Approval Log Updated");
this.GetApprovalLogs();

},

error:(err:any)=>{
console.log(err);
}

});

}


// DELETE
DeleteApprovalLog(id:number){

this.approvallogservice.DeleteApprovalLog(id).subscribe({

next:(res:any)=>{

alert("Approval Log Deleted");
this.GetApprovalLogs();

},

error:(err:any)=>{
console.log(err);
}

});

}


// Pagination
nextPage(){

this.page++;
this.GetApprovalLogs();

}


previousPage(){

if(this.page>1){

this.page--;
this.GetApprovalLogs();

}

}

}
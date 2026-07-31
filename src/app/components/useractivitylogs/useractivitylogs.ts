import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UseractivitylogsService } from '../../services/useractivitylogs/useractivitylogs.service';
@Component({
selector:'app-useractivitylogs',
standalone:true,
imports:[CommonModule,FormsModule],
templateUrl:'./useractivitylogs.html',
styleUrl:'./useractivitylogs.scss'
})
export class Useractivitylogs implements OnInit{

constructor(private useractivitylogsservice:UseractivitylogsService,private cd:ChangeDetectorRef){}

ngOnInit():void{
this.GetUserActivityLogs();
}

page=1;
pagesize=5;

allUserActivityLogs:any[]=[];

GetUserActivityLogs(){
this.useractivitylogsservice.getUserActivityLogs().subscribe({
next:(res:any)=>{
this.allUserActivityLogs=res.data;
this.cd.detectChanges();
},
error:(err:any)=>{
console.log(err);
}
});
}

SaveUserActivityLog(data:any){
this.useractivitylogsservice.SaveUserActivityLog(data).subscribe({
next:(res:any)=>{
alert("User Activity Log Added");
this.GetUserActivityLogs();
},
error:(err:any)=>{
console.log(err);
}
});
}

UpdateUserActivityLog(id:number,data:any){
this.useractivitylogsservice.UpdateUserActivityLog(id,data).subscribe({
next:(res:any)=>{
alert("User Activity Log Updated");
this.GetUserActivityLogs();
},
error:(err:any)=>{
console.log(err);
}
});
}

DeleteUserActivityLog(id:number){
this.useractivitylogsservice.DeleteUserActivityLog(id).subscribe({
next:(res:any)=>{
alert("User Activity Log Deleted");
this.GetUserActivityLogs();
},
error:(err:any)=>{
console.log(err);
}
});
}

nextPage(){
this.page++;
this.GetUserActivityLogs();
}

previousPage(){
if(this.page>1){
this.page--;
this.GetUserActivityLogs();
}
}

}
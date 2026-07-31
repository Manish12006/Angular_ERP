import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StateService } from '../../../services/master/state.service';

@Component({
selector:'app-state',
standalone:true,
imports:[CommonModule,FormsModule],
templateUrl:'./state.html',
styleUrl:'./state.scss'
})
export class State implements OnInit{

constructor(private stateserv:StateService,private cd:ChangeDetectorRef){}

ngOnInit():void{
this.getState();
}

page=1;
pagesize=5;
allState:any[]=[];

getState(){
this.stateserv.getState().subscribe({
next:(res:any)=>{
this.allState=res.data;
this.cd.detectChanges();
},
error:(err:any)=>{
console.log(err);
}
});
}

SaveState(data:any){
this.stateserv.SaveState(data).subscribe({
next:(res:any)=>{
alert("State Added Successfully");
this.getState();
},
error:(err:any)=>{
console.log(err);
}
});
}

UpdateState(id:number,data:any){
this.stateserv.UpdateState(id,data).subscribe({
next:(res:any)=>{
alert("State Updated Successfully");
this.getState();
},
error:(err:any)=>{
console.log(err);
}
});
}

DeleteState(id:number){
this.stateserv.DeleteState(id).subscribe({
next:(res:any)=>{
alert("State Deleted Successfully");
this.getState();
},
error:(err:any)=>{
console.log(err);
}
});
}

nextPage(){
this.page++;
this.getState();
}

previousPage(){
if(this.page>1){
this.page--;
this.getState();
}
}

}
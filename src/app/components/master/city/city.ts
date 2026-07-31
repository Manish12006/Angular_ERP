import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CityService } from '../../../services/master/city.service';

@Component({
selector:'app-city',
standalone:true,
imports:[CommonModule,FormsModule],
templateUrl:'./city.html',
styleUrl:'./city.scss'
})
export class City implements OnInit {

constructor(private cityservice:CityService,private cd:ChangeDetectorRef){}

ngOnInit():void{
this.getCity();
}

page=1;
pagesize=5;
allCity:any[]=[];

getCity(){
this.cityservice.getCity().subscribe({
next:(res:any)=>{
this.allCity=res.data;
this.cd.detectChanges();
},
error:(err:any)=>{
console.log(err);
}
});
}

SaveCity(data:any){
this.cityservice.SaveCity(data).subscribe({
next:(res:any)=>{
alert("City Added Successfully");
this.getCity();
},
error:(err:any)=>{
console.log(err);
}
});
}

UpdateCity(id:number,data:any){
this.cityservice.UpdateCity(id,data).subscribe({
next:(res:any)=>{
alert("City Updated Successfully");
this.getCity();
},
error:(err:any)=>{
console.log(err);
}
});
}

DeleteCity(id:number){
this.cityservice.DeleteCity(id).subscribe({
next:(res:any)=>{
alert("City Deleted Successfully");
this.getCity();
},
error:(err:any)=>{
console.log(err);
}
});
}

nextPage(){
this.page++;
this.getCity();
}

previousPage(){
if(this.page>1){
this.page--;
this.getCity();
}
}

}
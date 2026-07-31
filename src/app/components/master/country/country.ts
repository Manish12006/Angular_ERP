import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CountryService } from '../../../services/master/country.service';

@Component({
selector:'app-country',
standalone:true,
imports:[CommonModule,FormsModule],
templateUrl:'./country.html',
styleUrl:'./country.scss'
})
export class Country implements OnInit{

constructor(private countryservice:CountryService,private cd:ChangeDetectorRef){}

ngOnInit():void{
this.getCountry();
}

page=1;
pagesize=5;
allCountry:any[]=[];

getCountry(){
this.countryservice.getCountry().subscribe({
next:(res:any)=>{
this.allCountry=res.data;
this.cd.detectChanges();
},
error:(err:any)=>{
console.log(err);
}
});
}

SaveCountry(data:any){
this.countryservice.SaveCountry(data).subscribe({
next:(res:any)=>{
alert("Country Added Successfully");
this.getCountry();
},
error:(err:any)=>{
console.log(err);
}
});
}

UpdateCountry(id:number,data:any){
this.countryservice.UpdateCountry(id,data).subscribe({
next:(res:any)=>{
alert("Country Updated Successfully");
this.getCountry();
},
error:(err:any)=>{
console.log(err);
}
});
}

DeleteCountry(id:number){
this.countryservice.DeleteCountry(id).subscribe({
next:(res:any)=>{
alert("Country Deleted Successfully");
this.getCountry();
},
error:(err:any)=>{
console.log(err);
}
});
}

nextPage(){
this.page++;
this.getCountry();
}

previousPage(){
if(this.page>1){
this.page--;
this.getCountry();
}
}

}
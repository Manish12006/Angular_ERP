import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyService } from '../../../services/master/currency.service';

@Component({
selector:'app-currency',
standalone:true,
imports:[CommonModule,FormsModule],
templateUrl:'./currency.html',
styleUrl:'./currency.scss'
})
export class Currency implements OnInit{

constructor(private currencyservice:CurrencyService,private cd:ChangeDetectorRef){}

ngOnInit():void{
this.getCurrency();
}

page=1;
pagesize=5;
allCurrency:any[]=[];

getCurrency(){
this.currencyservice.getCurrency().subscribe({
next:(res:any)=>{
this.allCurrency=res.data;
this.cd.detectChanges();
},
error:(err:any)=>{
console.log(err);
}
});
}

SaveCurrency(data:any){
this.currencyservice.SaveCurrency(data).subscribe({
next:(res:any)=>{
alert("Currency Added Successfully");
this.getCurrency();
},
error:(err:any)=>{
console.log(err);
}
});
}

UpdateCurrency(id:number,data:any){
this.currencyservice.UpdateCurrency(id,data).subscribe({
next:(res:any)=>{
alert("Currency Updated Successfully");
this.getCurrency();
},
error:(err:any)=>{
console.log(err);
}
});
}

DeleteCurrency(id:number){
this.currencyservice.DeleteCurrency(id).subscribe({
next:(res:any)=>{
alert("Currency Deleted Successfully");
this.getCurrency();
},
error:(err:any)=>{
console.log(err);
}
});
}

nextPage(){
this.page++;
this.getCurrency();
}

previousPage(){
if(this.page>1){
this.page--;
this.getCurrency();
}
}

}
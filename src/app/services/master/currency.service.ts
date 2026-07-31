import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
providedIn:'root'
})
export class CurrencyService {

constructor(private http:HttpClient){}

url="https://localhost:7271/api/Currency?page=1&pageSize=10";

getCurrency(){
return this.http.get<any>(this.url);
}

url2="https://localhost:7271/api/Currency";

SaveCurrency(data:any){
return this.http.post(this.url2,data);
}

murl="https://localhost:7271/api/Currency";

getCurrencyById(id:number){
return this.http.get<any>(`${this.murl}/${id}`);
}

durl="https://localhost:7271/api/Currency";

DeleteCurrency(id:number){
return this.http.delete(`${this.durl}/${id}`);
}

uurl="https://localhost:7271/api/Currency";

UpdateCurrency(id:number,data:any){
return this.http.put(`${this.uurl}/${id}`,data);
}

}
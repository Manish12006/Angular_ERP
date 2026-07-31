import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
providedIn:'root'
})
export class CountryService {

constructor(private http:HttpClient){}

url="https://localhost:7271/api/Country?page=1&pageSize=10";

getCountry(){
return this.http.get<any>(this.url);
}

url2="https://localhost:7271/api/Country";

SaveCountry(data:any){
return this.http.post(this.url2,data);
}

murl="https://localhost:7271/api/Country";

getCountryById(id:number){
return this.http.get<any>(`${this.murl}/${id}`);
}

durl="https://localhost:7271/api/Country";

DeleteCountry(id:number){
return this.http.delete(`${this.durl}/${id}`);
}

uurl="https://localhost:7271/api/Country";

UpdateCountry(id:number,data:any){
return this.http.put(`${this.uurl}/${id}`,data);
}

}
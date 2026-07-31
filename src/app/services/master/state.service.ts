import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
providedIn:'root'
})
export class StateService {

constructor(private http:HttpClient){}

url="https://localhost:7271/api/State?page=1&pageSize=10";

getState(){
return this.http.get<any>(this.url);
}

url2="https://localhost:7271/api/State";

SaveState(data:any){
return this.http.post(this.url2,data);
}

murl="https://localhost:7271/api/State";

getStateById(id:number){
return this.http.get<any>(`${this.murl}/${id}`);
}

durl="https://localhost:7271/api/State";

DeleteState(id:number){
return this.http.delete(`${this.durl}/${id}`);
}

uurl="https://localhost:7271/api/State";

UpdateState(id:number,data:any){
return this.http.put(`${this.uurl}/${id}`,data);
}

}
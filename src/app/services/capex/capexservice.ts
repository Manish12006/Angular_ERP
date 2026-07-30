import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';

@Injectable({providedIn:'root'})
export class Capexservice {

    constructor(private http:HttpClient){}
  
    //get capex
    geturl = "https://localhost:44392/api/v1/Capex";
    getCapex(page:number, pagesize:number){
        return this.http.get<any>(`${this.geturl}?page=${page}&pagesize=${pagesize}`);
    }
}

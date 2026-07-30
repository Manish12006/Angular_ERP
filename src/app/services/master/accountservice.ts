import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({providedIn:'root'})
export class Accountservice {
    constructor(private http:HttpClient){}
    geturl = "https://localhost:7271/api/v1/accountmasters";
    getaccounts(PageNum:number, PageSize:number)
    {   
        return this.http.get<any>(`${this.geturl}?page=${PageNum}&pageSize=${PageSize}`);
    }
}

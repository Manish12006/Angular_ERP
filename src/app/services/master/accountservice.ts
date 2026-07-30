import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Accountservice {
    constructor(private http: HttpClient) { }
    geturl = "https://localhost:7271/api/v1/accountmasters";
    getaccounts(PageNum: number, PageSize: number) {
        return this.http.get<any>(`${this.geturl}?page=${PageNum}&pageSize=${PageSize}`);
    }

    delurl = "https://localhost:7271/api/v1/accountmasters";
    delaccount(id: number) {
        return this.http.delete<any>(`${this.delurl}/${id}`);
    }

    getacctypeurl = "https://localhost:7271/api/v1/accountmasters/account-types"
    getacctype() {
        return this.http.get<any>(this.getacctypeurl);
    }

    postaccounturl = "https://localhost:7271/api/v1/accountmasters?type=Liability";
    postaccount(data: any) {
        return this.http.post<any>(this.postaccounturl, data);
    }

    puturl = "https://localhost:7271/api/v1/accountmasters/4?type=Income"
    
    putaccount(model: any) {

        return this.http.put<any>(
            `${this.geturl}/${model.accountId}?type=${model.type}`,
            {
                accountName: model.accountName
            }
        );
    }

    filterByType(type: any, page: number, pageSize: number) {
        return this.http.get<any>(
            `${this.geturl}/AccountType/${type}?page=${page}&pageSize=${pageSize}`
        );
    }


}

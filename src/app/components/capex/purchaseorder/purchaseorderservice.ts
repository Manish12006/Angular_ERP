import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Purchaseorder } from './purchaseorder';
import { purchaseorderResponse } from './purchaseorderinterface';

@Service()
export class Purchaseorderservice {
  private readonly http=inject(HttpClient)

    url="https://localhost:7271/api/v1/PurchaseOrder";
   
    Create(data:Purchaseorder):Observable<purchaseorderResponse>
    {
        return this.http.post<purchaseorderResponse>(this.url,data)
    }

    Update(data:Purchaseorder):Observable<purchaseorderResponse>
    {
        return this.http.put<purchaseorderResponse>(this.url,data)
    }

    Delete(id:number):Observable<purchaseorderResponse>
    {
        return this.http.delete<purchaseorderResponse>(this.url+"/"+id)
    }
    
    readById(id:number):Observable<purchaseorderResponse>
    {
        return this.http.get<purchaseorderResponse>(this.url+"/"+id)
    }

    readAll(): Observable<purchaseorderResponse> {
        return this.http.get<purchaseorderResponse>(this.url);
    }
            
}





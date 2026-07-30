import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { purchaseOrderCreateDTO, purchaseOrderItem, purchaseOrderResponse, purchaseOrderUpdateDTO } from './purchaseorderinterface';
import { Observable } from 'rxjs';
import { Purchaseorder } from './purchaseorder';

@Service()
export class Purchaseorderservice {
  http=inject(HttpClient)

    createUrl="https://localhost:7271/api/v1/PurchaseOrder";
    updateUrl="https://localhost:7271/api/v1/PurchaseOrder"
    deleteUrl="https://localhost:7271/api/v1/PurchaseOrder"
    read="https://localhost:7271/api/v1/PurchaseOrder"


    create(reqdata:purchaseOrderCreateDTO):Observable<purchaseOrderResponse>{
        return this.http.post<purchaseOrderResponse>(this.createUrl,reqdata)
    }

    update(req:purchaseOrderUpdateDTO,updateId:number):Observable<purchaseOrderResponse>{
        return this.http.put<purchaseOrderResponse>(`${this.updateUrl}/${updateId}`,req)
    }

    delete(delId:number):Observable<purchaseOrderResponse>{
        return this.http.delete<purchaseOrderResponse>(`${this.deleteUrl}/${delId}`)
    }

    readById(readId:number):Observable<purchaseOrderResponse>{
        return this.http.get<purchaseOrderResponse>(`${this.read}/${readId}`)
    }
}


import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { POItemCreatedRequestDTO, POItemResponseDTO } from './ipurchase-order-item';
import { Observable } from 'rxjs/internal/Observable';

@Service()
export class POIService {
    private readonly http=inject(HttpClient);

    url="https://localhost:7271/api/v1/PurchaseOrderItem";

   create(data:POItemCreatedRequestDTO):Observable<POItemResponseDTO>
       {
           return this.http.post<POItemResponseDTO>(this.url,data)
       }
   
       update(data:POItemCreatedRequestDTO):Observable<POItemResponseDTO>
       {
           return this.http.put<POItemResponseDTO>(this.url,data)
       }
   
       delete(id:number):Observable<POItemResponseDTO>
       {
           return this.http.delete<POItemResponseDTO>(this.url+"/"+id)
       }
   
       readById(id:number):Observable<POItemResponseDTO>
       {
           return this.http.get<POItemResponseDTO>(this.url+"/"+id)
       }
   
       readAll(): Observable<POItemResponseDTO> {
           return this.http.get<POItemResponseDTO>(this.url);
       }
}

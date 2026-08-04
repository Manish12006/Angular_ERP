import { HttpClient } from '@angular/common/http';


import { Observable } from 'rxjs';

import { Injectable, Service, inject } from '@angular/core';
import { grnCreateDTO, grnResponse } from './grn-interface';

@Service()
export class GrnService {
    private readonly http=inject(HttpClient)

    url="https://localhost:7271/api/GRN";

    create(data:grnCreateDTO):Observable<grnResponse>
    {
        return this.http.post<grnResponse>(this.url,data)
    }

    update(data:grnCreateDTO):Observable<grnResponse>
    {
        return this.http.put<grnResponse>(this.url,data)
    }

    delete(id:number):Observable<grnResponse>
    {
        return this.http.delete<grnResponse>(`${this.url}/${id}`)
    }

    readById(id:number):Observable<grnResponse>
    {
        return this.http.get<grnResponse>(`${this.url}/${id}`)
    }

    readAll(): Observable<grnResponse> {
        return this.http.get<grnResponse>(this.url);
    }   
    
}

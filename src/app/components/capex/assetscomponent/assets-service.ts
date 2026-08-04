import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { AssetsCreatedRequestDTO, AssetsResponse } from './iasset-s';
import { Observable } from 'rxjs';
import { url } from 'inspector/promises';

@Service()
export class AssetsService {

    private readonly http=inject(HttpClient);

    url="https://localhost:7271/api/v1/Asset";
   
    create(data:AssetsCreatedRequestDTO):Observable<AssetsResponse>
    {
        return this.http.post<AssetsResponse>(this.url,data)
    }

    update(data:AssetsCreatedRequestDTO):Observable<AssetsResponse>
    {
        return this.http.put<AssetsResponse>(this.url,data)
    }

    delete(id:number):Observable<AssetsResponse>
    {
        return this.http.delete<AssetsResponse>(this.url+"/"+id)
    }

    readById(id:number):Observable<AssetsResponse>
    {
        return this.http.get<AssetsResponse>(this.url+"/"+id)
    }

    readAll(): Observable<AssetsResponse> {
        return this.http.get<AssetsResponse>(this.url);
    }
   

}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
providedIn:'root'
})
export class UseractivitylogsService {

constructor(private http:HttpClient){}

url="https://localhost:7271/api/UserActivityLogs?page=1&pageSize=10";

getUserActivityLogs(){
return this.http.get<any>(this.url);
}

url2="https://localhost:7271/api/UserActivityLogs";

SaveUserActivityLog(data:any){
return this.http.post(this.url2,data);
}

murl="https://localhost:7271/api/UserActivityLogs";

getUserActivityLogById(id:number){
return this.http.get<any>(`${this.murl}/${id}`);
}

durl="https://localhost:7271/api/UserActivityLogs";

DeleteUserActivityLog(id:number){
return this.http.delete(`${this.durl}/${id}`);
}

uurl="https://localhost:7271/api/UserActivityLogs";

UpdateUserActivityLog(id:number,data:any){
return this.http.put(`${this.uurl}/${id}`,data);
}

}
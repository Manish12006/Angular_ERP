import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn:'root'
})
export class NotificationlogsService {

constructor(private http:HttpClient){}

url = "https://localhost:7271/api/NotificationLogs";

getNotificationLogs(page: number, pageSize: number) {
  return this.http.get<any>(
    `${this.url}?page=${page}&pageSize=${pageSize}`
  );
}

url2="https://localhost:7271/api/NotificationLogs";

SaveNotificationLog(data:any){
return this.http.post(this.url2,data);
}

murl="https://localhost:7271/api/NotificationLogs";

getNotificationLogById(id:number){
return this.http.get<any>(`${this.murl}/${id}`);
}

durl="https://localhost:7271/api/NotificationLogs";

DeleteNotificationLog(id:number){
return this.http.delete(`${this.durl}/${id}`);
}

uurl="https://localhost:7271/api/NotificationLogs";

UpdateNotificationLog(id:number,data:any){
return this.http.put(`${this.uurl}/${id}`,data);
}

}
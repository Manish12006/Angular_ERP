import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuditlogsService {

  constructor(private http: HttpClient) { }

  // Get All Audit Logs
  url = "http://localhost:5078/api/AuditLogs?page=1&pageSize=10";

  getAuditLogs() {
    return this.http.get<any>(this.url);
  }

  // Save Audit Log
  url2 = "http://localhost:5078/api/AuditLogs";

  SaveAuditLog(data: any) {
    return this.http.post(this.url2, data);
  }

  // Get Audit Log By Id
  murl = "http://localhost:5078/api/AuditLogs";

  getAuditLogById(id: number) {
    return this.http.get<any>(`${this.murl}/${id}`);
  }

  // Delete Audit Log
  durl = "http://localhost:5078/api/AuditLogs";

  DeleteAuditLog(id: number) {
    return this.http.delete(`${this.durl}/${id}`);
  }

  // Update Audit Log
  uurl = "http://localhost:5078/api/AuditLogs";

  UpdateAuditLog(id: number, data: any) {
    return this.http.put(`${this.uurl}/${id}`, data);
  }

}
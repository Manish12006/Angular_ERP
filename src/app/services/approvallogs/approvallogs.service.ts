import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApprovallogsService {

  constructor(private http: HttpClient) { }


  // Get All Approval Logs
 getApprovalLogs(page: number, pageSize: number) {
  return this.http.get<any>(
    `https://localhost:7271/api/ApprovalLogs?page=${page}&pageSize=${pageSize}`
  );
}


  // Save Approval Log
  url2 = "https://localhost:7271/api/ApprovalLogs";

  SaveApprovalLog(data: any) {
    return this.http.post(this.url2, data);
  }


  // Get Approval Log By Id
  murl = "https://localhost:7271/api/ApprovalLogs";

  getApprovalLogById(id: number) {
    return this.http.get<any>(`${this.murl}/${id}`);
  }


  // Delete Approval Log
  durl = "https://localhost:7271/api/ApprovalLogs";

  DeleteApprovalLog(id: number) {
    return this.http.delete(`${this.durl}/${id}`);
  }


  // Update Approval Log
  uurl = "https://localhost:7271/api/ApprovalLogs";

  UpdateApprovalLog(id: number, data: any) {
    return this.http.put(`${this.uurl}/${id}`, data);
  }

}
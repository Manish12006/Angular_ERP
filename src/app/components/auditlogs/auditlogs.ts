import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuditlogsService } from '../../services/auditlogs/auditlogs.service';

@Component({
  selector: 'app-auditlogs',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './auditlogs.html',
  styleUrl: './auditlogs.scss'
})
export class Auditlogs {

  constructor(private auditserv: AuditlogsService,private cd: ChangeDetectorRef) {
    this.GetAuditLogs();
  }

  auditLogForm:any = new FormGroup({
    auditLogId: new FormControl(0),
    userId: new FormControl(0),
    action: new FormControl(''),
    entityName: new FormControl(''),
    oldData: new FormControl(''),
    newData: new FormControl(''),
    auditByUser: new FormControl(''),
    auditAt: new FormControl(new Date())
  });

  allAuditLogs: any[] = [];

  // Get All Audit Logs
  GetAuditLogs() {
    
    this.auditserv.getAuditLogs().subscribe({
      next: (res: any) => {
        console.log(res);
        this.allAuditLogs = res.data.data;
        this.cd.detectChanges();
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  // Save Audit Log
  SaveAuditLog() {
    this.auditserv.SaveAuditLog(this.auditLogForm.value).subscribe({
      next: (res: any) => {
        alert("Audit Log Added Successfully");
        this.GetAuditLogs();

        this.auditLogForm.reset({
          auditLogId: 0,
          userId: 0,
          action: '',
          entityName: '',
          oldData: '',
          newData: '',
          auditByUser: '',
          auditAt: new Date()
        });
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  // Delete Audit Log
  DeleteAuditLog(id: number) {
    this.auditserv.DeleteAuditLog(id).subscribe({
      next: (res: any) => {
        alert("Audit Log Deleted Successfully");
        this.GetAuditLogs();
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  // Edit Audit Log
  EditAuditLog(log: any) {
    this.auditLogForm.patchValue({
      auditLogId: log.auditLogId,
      userId: log.userId,
      action: log.action,
      entityName: log.entityName,
      oldData: log.oldData,
      newData: log.newData,
      auditByUser: log.auditByUser,
      auditAt: log.auditAt
    });
  }

  // Update Audit Log
  UpdateAuditLog() {
    const id = this.auditLogForm.value.auditLogId!;

    this.auditserv.UpdateAuditLog(id, this.auditLogForm.value).subscribe({
      next: (res: any) => {
        alert("Audit Log Updated Successfully");
        this.GetAuditLogs();
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  // Reset Form
  ResetForm() {
    this.auditLogForm.reset({
      auditLogId: 0,
      userId: 0,
      action: '',
      entityName: '',
      oldData: '',
      newData: '',
      auditByUser: '',
      auditAt: new Date()
    });
  }
}
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationlogsService } from '../../services/notificationlogs/notificationlogs.service';

@Component({
  selector: 'app-notificationlogs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notificationlogs.html',
  styleUrl: './notificationlogs.scss'
})
export class Notificationlogs implements OnInit {

  constructor(
    private notifyserv: NotificationlogsService,
    private cd: ChangeDetectorRef
  ) {}

  page = 1;
  pagesize = 5;

  allNotificationLogs: any[] = [];

  ngOnInit(): void {
    this.GetNotificationLogs();
  }

  // Get All Notification Logs
  GetNotificationLogs() {
    this.notifyserv.getNotificationLogs(this.page, this.pagesize).subscribe({
      next: (res: any) => {
        this.allNotificationLogs = res.data;
        this.cd.detectChanges();
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  // Save Notification Log
  SaveNotificationLog(data: any) {
    this.notifyserv.SaveNotificationLog(data).subscribe({
      next: () => {
        alert("Notification Log Added Successfully");
        this.GetNotificationLogs();
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  // Update Notification Log
  UpdateNotificationLog(id: number, data: any) {
    this.notifyserv.UpdateNotificationLog(id, data).subscribe({
      next: () => {
        alert("Notification Log Updated Successfully");
        this.GetNotificationLogs();
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  // Delete Notification Log
  DeleteNotificationLog(id: number) {
    this.notifyserv.DeleteNotificationLog(id).subscribe({
      next: () => {
        alert("Notification Log Deleted Successfully");
        this.GetNotificationLogs();
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  nextPage() {
    this.page++;
    this.GetNotificationLogs();
  }

  previousPage() {
    if (this.page > 1) {
      this.page--;
      this.GetNotificationLogs();
    }
  }
}
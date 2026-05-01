import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { RouterLink } from "@angular/router";
import { IEventSummary } from '../../model/interfaces/EventSummary';
import { AdminService } from '../../services/admin-service';
import { MasterService } from '../../services/master-service';
import { IApiResponse } from '../../model/interfaces/ApiResponse';
import { HttpErrorResponse } from '@angular/common/http';
import { Toast } from '../../shared/reusableComponents/toast/toast';
import { ToastType } from '../../model/toast.model.ts';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-event-list',
  imports: [RouterLink, Toast, DatePipe],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList implements OnInit {
  eventList = signal<IEventSummary[]>([]);
  adminSrc = inject(AdminService);
  masterSrc = inject(MasterService);

  deleteEventId = signal<string>("");
  @ViewChild('toast') toast!: Toast;
  toastType = signal<ToastType>('info');
  delay = signal<number>(2000);
  ngOnInit(): void {
    this.getAllEvents();
  }

  getAllEvents() {
    this.masterSrc.getAllEvents().subscribe({
      next: (res: IApiResponse) => {
        this.toastType.set('success');
        this.eventList.set(res.data);
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }

  deleteClicked(id: string) {
    this.deleteEventId.set(id);
  }

  cancelClicked() {
    this.deleteEventId.set("");
  }

  deleteEvent() {
    this.adminSrc.deleteEvent(this.deleteEventId()).subscribe({
      next: (res: IApiResponse) => {
        this.toastType.set('success');
        this.toast.show(res.statusMessage);
        this.getAllEvents();
        this.deleteEventId.set("");
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }

  // getEventStatus(startDate: string, endDate: string, isClass: boolean) {
  //   const currentDate = new Date();
  //   const evtStartDate = new Date(startDate);
  //   const evtEndDate = new Date(endDate);
  //   if (evtEndDate > currentDate){
  //     if (isClass) return 'badge badge-upcoming';
  //     return 'Upcoming';
  //   }
  //   else if (evtEndDate <= currentDate) {
  //     if (isClass) return 'badge badge-soft';
  //     return 'On-going';
  //   }
  //   if (isClass) return 'badge badge-complete';
  //   return "Completed"
  // }
}

import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AdminService } from '../../services/admin-service';
import { MasterService } from '../../services/master-service';
import { Toast } from '../../shared/reusableComponents/toast/toast';
import { ToastType } from '../../model/toast.model.ts';
import { IApiResponse } from '../../model/interfaces/ApiResponse';
import { Event as EventClass } from '../../model/classes/Event';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { IsoToDateInputPipe } from '../../shared/pipes/iso-to-date-input-pipe';

@Component({
  selector: 'app-manage-event',
  imports: [Toast, RouterLink, FormsModule, IsoToDateInputPipe],
  templateUrl: './manage-event.html',
  styleUrl: './manage-event.css',
})
export class ManageEvent implements OnInit {
  activatedRoute = inject(ActivatedRoute);
  masterSrc = inject(MasterService);
  adminSrc = inject(AdminService);
  router = inject(Router);

  eventId = signal<string>("0");
  eventObj = signal<EventClass>(new EventClass());

  @ViewChild('toast') toast!: Toast;
  toastType = signal<ToastType>('info');
  delay = signal<number>(2000);

  constructor() {
    this.activatedRoute.params.subscribe((res: any) => {
      if (res.id !== "0") {
        this.eventId.set(res.id);
        this.getEventDetailsById(res.id);
      }
    })
  }
  ngOnInit(): void {

  }

  getEventDetailsById(eventId: string) {
    this.masterSrc.getEventDetailsById(eventId).subscribe({
      next: (res: IApiResponse) => {
        this.toastType.set('success');
        this.eventObj.set(res.data);
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }

  createEvent() {
    this.adminSrc.createEvent(this.eventObj()).subscribe({
      next: (res: IApiResponse) => {
        this.toastType.set('success');
        this.toast.show(res.statusMessage);
        this.router.navigateByUrl("/event-list");
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }

  updateEvent() {
    this.adminSrc.updateEvent(this.eventObj()).subscribe({
      next: (res: IApiResponse) => {
        this.toastType.set('success');
        this.toast.show(res.statusMessage);
        this.router.navigateByUrl("/event-list");
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }

  onStartDateChange(date: string) {
    this.eventObj().startDate = `${date}T00:00:00`;
  }

  onEndDateChange(date: string) {
    this.eventObj().endDate = `${date}T00:00:00`;
  }
}

import { Component, inject, signal, ViewChild } from '@angular/core';
import { Event } from '../../model/classes/Event';
import { MasterService } from '../../services/master-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IApiResponse } from '../../model/interfaces/ApiResponse';
import { HttpErrorResponse } from '@angular/common/http';
import { Toast } from '../../shared/reusableComponents/toast/toast';
import { ToastType } from '../../model/toast.model.ts';
import { IEventSummary } from '../../model/interfaces/EventSummary';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../services/auth-service';
import { UserService } from '../../services/user-service';
import { EventRegistration } from '../../model/classes/EventRegistration';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event-details',
  imports: [Toast, DatePipe, RouterLink, FormsModule],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  eventSummaryObj = signal<IEventSummary | null>(null);
  eventId = signal<string>("0");
  registerObj = signal<EventRegistration>(new EventRegistration());

  masterSrc = inject(MasterService);
  authSrc = inject(AuthService);
  userSrc = inject(UserService);
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);

  @ViewChild('toast') toast!: Toast;
  toastType = signal<ToastType>('info');
  delay = signal<number>(2000);

  constructor() {
    this.activatedRoute.params.subscribe((res: any) => {
      this.eventId.set(res.id);
      this.getEventDetailsById(res.id);
    })
  }

  getEventDetailsById(eventId: string) {
    this.masterSrc.getEventDetailsById(eventId).subscribe({
      next: (res: IApiResponse) => {
        this.toastType.set('success');
        this.eventSummaryObj.set(res.data);
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }

  registerEvent() {
    this.registerObj().eventId = this.eventId();
    this.registerObj().userId = this.authSrc.userId();
    this.userSrc.registerEvent(this.registerObj()).subscribe({
      next: (res: IApiResponse) => {
        if (res.data) {
          this.toastType.set('success');
          this.toast.show(res.statusMessage);
          this.router.navigateByUrl("my-registrations");
        }
        else {
          this.toastType.set('danger');
          this.toast.show(res.statusMessage);
        }
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }
}

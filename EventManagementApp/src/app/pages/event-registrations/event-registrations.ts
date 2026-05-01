import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { EventRegistration } from '../../model/classes/EventRegistration';
import { AdminService } from '../../services/admin-service';
import { IApiResponse } from '../../model/interfaces/ApiResponse';
import { HttpErrorResponse } from '@angular/common/http';
import { Toast } from '../../shared/reusableComponents/toast/toast';
import { ToastType } from '../../model/toast.model.ts';

@Component({
  selector: 'app-event-registrations',
  imports: [Toast],
  templateUrl: './event-registrations.html',
  styleUrl: './event-registrations.css',
})
export class EventRegistrations implements OnInit {
  eventRegistrations = signal<EventRegistration[]>([]);

  adminSrc = inject(AdminService);

  @ViewChild('toast') toast!: Toast;
  toastType = signal<ToastType>('info');
  delay = signal<number>(2000);

  ngOnInit(): void {
    this.getAllRegistrations();
  }

  getAllRegistrations() {
    this.adminSrc.getAllRegistrations().subscribe({
      next: (res: IApiResponse) => {
        this.toastType.set('success');
        this.eventRegistrations.set(res.data);
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }
}

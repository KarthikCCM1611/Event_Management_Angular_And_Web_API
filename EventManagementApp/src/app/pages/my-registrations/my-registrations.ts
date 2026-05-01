import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { UserService } from '../../services/user-service';
import { Toast } from '../../shared/reusableComponents/toast/toast';
import { ToastType } from '../../model/toast.model.ts';
import { IApiResponse } from '../../model/interfaces/ApiResponse';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from "@angular/router";
import { IMyRegistration } from '../../model/interfaces/MyRegistration';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-my-registrations',
  imports: [Toast, RouterLink, DatePipe],
  templateUrl: './my-registrations.html',
  styleUrl: './my-registrations.css',
})
export class MyRegistrations implements OnInit {

  userId = signal<string>("");
  eventRegistrations = signal<IMyRegistration[]>([]);

  authSrc = inject(AuthService);
  userSrc = inject(UserService);

  @ViewChild('toast') toast!: Toast;
  toastType = signal<ToastType>('info');
  delay = signal<number>(2000);
  cancelEventId = signal<string>("");

  ngOnInit(): void {
    const userId = this.authSrc.userId()
    this.userId.set(userId);
    this.getRegisterationsByUserId(userId);
  }

  getRegisterationsByUserId(userId: string) {
    this.userSrc.getRegistarionsByUserId(userId).subscribe({
      next: (res: IApiResponse) => {
        this.toastType.set('success');
        this.eventRegistrations.set(res.data);
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error?.message);
      }
    })
  }

  cancelClicked(evtId: string) {
    this.cancelEventId.set(evtId);
  }

  closeClicked() {
    this.cancelEventId.set("");
  }
  
  cancelRegistartion() {
    this.userSrc.cancelRegistartion(this.userId(), this.cancelEventId()).subscribe({
      next: (res: IApiResponse) => {
        this.toastType.set('success');
        this.cancelEventId.set("");
        this.getRegisterationsByUserId(this.userId());
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }

}

import { Component, inject, signal, ViewChild } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { Toast } from '../../shared/reusableComponents/toast/toast';
import { ToastType } from '../../model/toast.model.ts';
import { AuthService } from '../../services/auth-service';
import { FormsModule, NgForm } from '@angular/forms';
import { IAuthResponse } from '../../model/interfaces/AuthResponse';
import { User } from '../../model/classes/User';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  imports: [RouterLink, Toast, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerObj = new User();

  @ViewChild('toast') toast!: Toast;
  toastType = signal<ToastType>('info');
  delay = signal<number>(2000);

  authSrc = inject(AuthService);
  router = inject(Router);

  onRegister(form: NgForm): void {
    if (form.invalid) {
      this.toastType.set('danger');
      this.toast.show('Form is invalid');
      return;
    }
    this.authSrc.register(this.registerObj).subscribe({
      next: (res: IAuthResponse) => {
        this.toastType.set('success');
        this.authSrc.setToken(res.accessToken)
        this.router.navigateByUrl("/home");
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }
}

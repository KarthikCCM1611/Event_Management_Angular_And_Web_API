import { Component, ElementRef, Input, signal, ViewChild } from '@angular/core';
import { ToastType } from '../../../model/toast.model.ts';

declare const bootstrap: any;

@Component({
  selector: 'app-toast',
  imports: [],
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})

export class Toast {
  @Input() type: ToastType = 'info';
  @Input() autohide = true;
  @Input() delay = 4000;

  @ViewChild('toastEl', { static: true }) toastEl!: ElementRef<HTMLDivElement>;

  message = signal<string>('');
  private instance: any;

  ngAfterViewInit() {
    if (!this.toastEl?.nativeElement) return;

    // Create bootstrap Toast instance once
    this.instance = new bootstrap.Toast(this.toastEl.nativeElement, {
      autohide: this.autohide,
      delay: this.delay
    });

    // When toast is hidden, clear message
    this.toastEl.nativeElement.addEventListener('hidden.bs.toast', () => {
      this.message.set('');
    });
  }

  /** **Ccall from parent to show a toast with a message */
  show(msg: string) {
    this.message.set(msg);

    if (this.instance) {
      this.instance.hide();
    }
    this.instance = new bootstrap.Toast(this.toastEl.nativeElement, {
      autohide: this.autohide,
      delay: this.delay
    });
    this.instance.show();
  }

  /** Optional: manual close from close button */
  close() {
    if (this.instance) {
      this.instance.hide();
    }
  }

  get classes(): string {
    switch (this.type) {
      case 'success': return 'text-bg-success';
      case 'warning': return 'text-bg-warning';
      case 'danger': return 'text-bg-danger';
      default: return 'text-bg-info';
    }
  }
}

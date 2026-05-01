import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { IEventSummary } from '../../model/interfaces/EventSummary';
import { MasterService } from '../../services/master-service';
import { Toast } from '../../shared/reusableComponents/toast/toast';
import { ToastType } from '../../model/toast.model.ts';
import { IApiResponse } from '../../model/interfaces/ApiResponse';
import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [Toast, DatePipe, RouterLink, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  eventList = signal<IEventSummary[]>([]);
  filteredEventList = signal<IEventSummary[]>([]);
  masterSrc = inject(MasterService);

  @ViewChild('toast') toast!: Toast;
  toastType = signal<ToastType>('info');
  delay = signal<number>(2000);
  searchInput: string = "";

  ngOnInit(): void {
    this.getAllEvents();
  }

  getAllEvents() {
    this.masterSrc.getAllEvents().subscribe({
      next: (res: IApiResponse) => {
        this.toastType.set('success');
        this.eventList.set(res.data);
        this.filteredEventList.set(res.data);
      },
      error: (error: HttpErrorResponse) => {
        this.toastType.set('danger');
        this.toast.show(error.error.message);
      }
    })
  }

  searchEvent() {
    const eventList = this.eventList().filter(evt => evt.name.toLowerCase().includes(this.searchInput.toLowerCase()) || evt.shortDescription.toLowerCase().includes(this.searchInput.toLowerCase()));
    this.filteredEventList.set(eventList);
  }
}

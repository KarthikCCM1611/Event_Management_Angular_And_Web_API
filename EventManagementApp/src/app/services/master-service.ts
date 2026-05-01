import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IApiResponse } from '../model/interfaces/ApiResponse';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MasterService {
  http = inject(HttpClient);

  getAllEvents(): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(`${environment.API_URL}/${environment.CONTROLLER.MASTER}/${environment.MASTER_CONTROLLER.GET_ALL_EVENTS}`);
  }
  getEventDetailsById(eventId: string): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(`${environment.API_URL}/${environment.CONTROLLER.MASTER}/${environment.MASTER_CONTROLLER.GET_EVENT_DETAILS_BY_ID}?eventId=${eventId}`);
  }
}

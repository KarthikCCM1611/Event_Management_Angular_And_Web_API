import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IApiResponse } from '../model/interfaces/ApiResponse';
import { Event as EventClass } from '../model/classes/Event';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  http = inject(HttpClient);
  createEvent(eventObj: EventClass): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(`${environment.API_URL}/${environment.CONTROLLER.ADMIN}/${environment.ADMIN_CONTROLLER.CREATE_EVENT}`, eventObj);
  }
  updateEvent(eventObj: EventClass): Observable<IApiResponse> {
    return this.http.put<IApiResponse>(`${environment.API_URL}/${environment.CONTROLLER.ADMIN}/${environment.ADMIN_CONTROLLER.UPDATE_EVENT}`, eventObj);
  }
  deleteEvent(eventId: string): Observable<IApiResponse> {
    return this.http.delete<IApiResponse>(`${environment.API_URL}/${environment.CONTROLLER.ADMIN}/${environment.ADMIN_CONTROLLER.DELETE_EVENT}?id=${eventId}`);
  }
  getAllRegistrations(): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(`${environment.API_URL}/${environment.CONTROLLER.ADMIN}/${environment.ADMIN_CONTROLLER.GET_ALL_REGISTRATIONS}`);
  }
  getAllUsersByEventId(eventId: string): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(`${environment.API_URL}/${environment.CONTROLLER.ADMIN}/${environment.ADMIN_CONTROLLER.GET_ALL_USERS_BY_EVENT_ID}?eventId=${eventId}`);
  }
}

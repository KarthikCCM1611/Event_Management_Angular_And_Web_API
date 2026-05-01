import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IApiResponse } from '../model/interfaces/ApiResponse';
import { environment } from '../../environments/environment';
import { EventRegistration } from '../model/classes/EventRegistration';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  http = inject(HttpClient);

  registerEvent(eventObj: EventRegistration): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(`${environment.API_URL}/${environment.CONTROLLER.USER}/${environment.USER_CONTROLLER.REGISTER_EVENT}`, eventObj);
  }

  getRegistarionsByUserId(userId: string): Observable<IApiResponse> {
    return this.http.get<IApiResponse>(`${environment.API_URL}/${environment.CONTROLLER.USER}/${environment.USER_CONTROLLER.GET_REGISTRATIONS_BY_USER_ID}?userId=${userId}`);
  }

  cancelRegistartion(userId: string, eventId: string): Observable<IApiResponse> {
    return this.http.delete<IApiResponse>(`${environment.API_URL}/${environment.CONTROLLER.USER}/${environment.USER_CONTROLLER.CANCEL_REGISTRATION}?userId=${userId}&&eventId=${eventId}`);
  }
}

import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { decodeJwt, getValueByKey, hasRole, JwtPayload } from '../shared/utils/jwt.utils/jwt.utils';
import { User } from '../model/classes/User';
import { Observable } from 'rxjs';
import { IAuthResponse } from '../model/interfaces/AuthResponse';
import { Login } from '../model/classes/Login';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  http = inject(HttpClient);

  private _token = signal<string | null>(localStorage.getItem('access_token'));
  token = computed(() => this._token());


  payload = computed<JwtPayload | null>(() => {
    const t = this._token();
    return t ? decodeJwt(t) : null;
  });

  isAdmin() { return hasRole(this.payload(), 'Admin'); }
  isUser() { return hasRole(this.payload(), 'User'); }

  /** Read email from common claim names */
  email = computed(() => getValueByKey(this.payload(), 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'));
  userId = computed(() => getValueByKey(this.payload(), 'UserId'));

  setToken(token: string) {
    this._token.set(token);
    localStorage.setItem('access_token', token);
  }

  clearToken() {
    this._token.set(null);
    localStorage.removeItem('access_token');
  }
  register(registerObj: User): Observable<IAuthResponse> {
    return this.http.post<IAuthResponse>(`${environment.API_URL}/${environment.CONTROLLER.AUTH}/${environment.AUTH_CONTROLLER.REGISTER}`, registerObj, { withCredentials: true });
  }
  login(loginObj: Login): Observable<IAuthResponse> {
    return this.http.post<IAuthResponse>(`${environment.API_URL}/${environment.CONTROLLER.AUTH}/${environment.AUTH_CONTROLLER.LOGIN}`, loginObj, { withCredentials: true });
  }

  refresh(): Observable<IAuthResponse> {
    return this.http.post<IAuthResponse>(`${environment.API_URL}/${environment.CONTROLLER.AUTH}/${environment.AUTH_CONTROLLER.REFRESH}`, {}, { withCredentials: true });
  }

  logout() {
    this.http.post<IAuthResponse>(`${environment.API_URL}/${environment.CONTROLLER.AUTH}/${environment.AUTH_CONTROLLER.LOGOUT}?id=${this.userId()}`, {}, { withCredentials: true }).subscribe();
    this.clearToken();
  }

  isLoggedIn() { return !!this._token(); }
}

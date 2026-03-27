import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User, Credentials, AuthResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  register(user: User): Observable<User> {
    return of(user);
  }

  login(credentials: Credentials): Observable<AuthResponse> {
    return of({
      token: 'dummy-token',
      role: '',
      username: '',
      email: '',
      userId: ''
    });
  }

  isTokenExpired(token: string): Observable<boolean> {
    return of(false);
  }
}
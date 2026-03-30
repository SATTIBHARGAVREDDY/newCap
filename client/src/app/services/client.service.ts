import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private baseUrl = `${environment.apiUrl}/api/client`;

  constructor(private http: HttpClient) {}

  getEvents(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/events`);
  }

  // ✅ RENAMED METHOD
  provideFeedback(eventId: number, feedback: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/feedback`, {
      eventId,
      feedback
    });
  }
}

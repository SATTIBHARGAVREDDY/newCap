import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ClientService {

  getEvents(): Observable<any[]> {
    return of([]);
  }

  // ✅ MUST accept string
  provideFeedback(eventId: string, feedback: string): Observable<any> {
    return of({});
  }
}
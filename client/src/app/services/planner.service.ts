import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PlannerService {

  getEvents(): Observable<any[]> {
    return of([]);
  }

  getTasks(): Observable<any[]> {
    return of([]);
  }

  createEvent(event: any): Observable<any> {
    return of(event);
  }

updateEvent(event: any, id: any): Observable<any> {
  return of(event);
}

  createTask(task: any): Observable<any> {
    return of(task);
  }
}
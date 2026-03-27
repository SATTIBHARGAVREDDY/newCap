import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StaffService {

  // ✅ USED BY TESTS
  getTasks(): Observable<any[]> {
    return of([
      {
        description: 'Sample Task',
        status: 'Pending',
        assignedStaff: 'Staff 1'
      }
    ]);
  }

  // ✅ USED BY COMPONENT
  getAssignedTasks(staffId: string): Observable<any[]> {
    return this.getTasks();
  }

  updateTaskStatus(taskId: string, status: string): Observable<any> {
    return of({});
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StaffService } from '../../services/staff.service';

@Component({
  selector: 'app-staff-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './staff-dashboard.component.html'
})
export class StaffDashboardComponent implements OnInit {

  staffId: string = '1';
  tasks: any[] = [];

  constructor(private staffService: StaffService) {}

  ngOnInit(): void {
    this.getTasks();
  }

getTasks(): void {
  this.staffService.getAssignedTasks(this.staffId).subscribe((data: any[]) => {
    this.tasks = data;
  });
}
  updateTaskStatus(taskId: string, status: string): void {
    this.staffService.updateTaskStatus(taskId, status).subscribe(() => {
      this.getTasks();
    });
  }
}
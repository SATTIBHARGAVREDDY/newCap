import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StaffService } from '../../services/staff.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-staff-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './staff-dashboard.component.html',
  styleUrls: ['./staff-dashboard.component.css'],
})
export class StaffDashboardComponent implements OnInit {

  staffId: string = '1';
  tasks: any[] = [];

  // FIX: both router & staffService included
  constructor(
    private staffService: StaffService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getTasks();
  }

  // Load Tasks
  getTasks(): void {
    this.staffService.getAssignedTasks(this.staffId).subscribe({
      next: (data) => this.tasks = data,
      error: () => console.log("Error fetching staff tasks")
    });
  }

  // Update Task Status
  updateTaskStatus(taskId: string, status: string): void {
    this.staffService.updateTaskStatus(taskId, status).subscribe({
      next: () => this.getTasks(),
      error: () => console.log("Failed to update task")
    });
  }

  // Logout
  logout(): void {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    this.router.navigate(['/login']);  // ✔ Correct Angular navigation
  }
}
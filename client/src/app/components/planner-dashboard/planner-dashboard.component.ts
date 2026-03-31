import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PlannerService } from '../../services/planner.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-planner-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './planner-dashboard.component.html',
  styleUrls: ['./planner-dashboard.component.css']
})
export class PlannerDashboardComponent implements OnInit {

  activeSection = 'events';  // 🔥 default view

  events: any[] = [];
  tasks: any[] = [];

  newEvent = {
    title: '',
    date: '',
    location: '',
    description: '',
    status: ''
  };

  newTask = {
    description: '',
    status: '',
    assignedStaff: ''
  };

  constructor(private router: Router) {}

  ngOnInit(): void {}

  setSection(section: string) {
    this.activeSection = section;
  }

  createEvent() {
    this.events.push({ ...this.newEvent, id: Date.now() });

    this.newEvent = {
      title: '',
      date: '',
      location: '',
      description: '',
      status: ''
    };

    this.activeSection = 'events'; // switch to event list
  }

  editEvent(event: any) {
    alert("Edit event feature can be added here");
  }

  createTask() {
    this.tasks.push({ ...this.newTask, id: Date.now() });

    this.newTask = {
      description: '',
      status: '',
      assignedStaff: ''
    };

    this.activeSection = 'tasks'; // switch to task list
  }

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    this.router.navigate(['/login']);
  }
}
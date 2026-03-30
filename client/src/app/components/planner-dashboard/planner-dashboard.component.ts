import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PlannerService } from '../../services/planner.service';

@Component({
  selector: 'app-planner-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './planner-dashboard.component.html'
})
export class PlannerDashboardComponent implements OnInit {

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

  selectedEvent: any = null;

  constructor(private plannerService: PlannerService) {}

  ngOnInit(): void {
    // ✅ DUMMY DATA (this is what Client & Staff are seeing)
    this.events = [
      {
        id: 1,
        title: 'My Birthday Party',
        date: '2024-08-12 19:04',
        location: 'Chennai',
        description: 'Birthday Event',
        status: 'Initiated'
      }
    ];

    this.tasks = [
      {
        id: 1,
        description: 'Birthday Event Allocated and Need 150 chairs',
        status: 'Initiated',
        assignedStaff: 'STF001'
      },
      {
        id: 2,
        description: 'Birthday Party Arrangement Need cake',
        status: 'Completed',
        assignedStaff: 'STF002'
      }
    ];
  }

  // ✅ Create Event (adds to source data)
  createEvent(): void {
    this.events.push({ ...this.newEvent, id: Date.now() });
    this.newEvent = {
      title: '',
      date: '',
      location: '',
      description: '',
      status: ''
    };
  }

  editEvent(event: any): void {
    this.selectedEvent = { ...event };
  }

  // ✅ Create Task (feeds Staff dashboard)
  createTask(): void {
    this.tasks.push({ ...this.newTask, id: Date.now() });
    this.newTask = {
      description: '',
      status: '',
      assignedStaff: ''
    };
  }
}
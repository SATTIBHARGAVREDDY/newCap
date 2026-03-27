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

  newEvent: any = {
    title: '',
    date: '',
    location: '',
    description: '',
    status: ''
  };

  newTask: any = {
    description: '',
    status: '',
    assignedStaff: ''
  };

  selectedEvent: any;

  constructor(private plannerService: PlannerService) {}

  ngOnInit(): void {
    this.getEvents();
    this.getTasks();
  }

  getEvents(): void {
    this.plannerService.getEvents().subscribe(data => {
      this.events = data;
    });
  }

  getTasks(): void {
    this.plannerService.getTasks().subscribe(data => {
      this.tasks = data;
    });
  }

  createEvent(): void {
    this.plannerService.createEvent(this.newEvent).subscribe(() => {
      this.getEvents();
    });
  }

updateEvent(event?: any, eventId?: any): void {
  const e = event || this.selectedEvent;
  const id = eventId || '1';

  this.plannerService.updateEvent(e, id).subscribe(() => {
    this.getEvents();
  });
}
  createTask(): void {
    this.plannerService.createTask(this.newTask).subscribe(() => {
      this.getTasks();
    });
  }
}
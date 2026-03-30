import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './client-dashboard.component.html'
})
export class ClientDashboardComponent implements OnInit {

  events: any[] = [];

  constructor(private clientService: ClientService) {}

  ngOnInit(): void {
    this.getEvents();
  }

  getEvents(): void {
    this.clientService.getEvents().subscribe(data => {
      this.events = data;
    });
  }

  provideFeedback(eventId: any, feedback: string): void {
    if (!feedback) {
      return;
    }

    this.clientService.provideFeedback(eventId, feedback).subscribe(() => {
      alert('Feedback submitted successfully');
      this.getEvents();   // ✅ FIXED
    });
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../services/client.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './client-dashboard.component.html',
  styleUrls: ['./client-dashboard.component.css'],
})
export class ClientDashboardComponent implements OnInit {

  events: any[] = [];

  constructor(
    private clientService: ClientService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getEvents();
  }

  // Fetch events
  getEvents(): void {
    this.clientService.getEvents().subscribe(data => {
      this.events = data;
    });
  }

  // Submit feedback
  provideFeedback(eventId: any, feedback: string): void {
    if (!feedback.trim()) return;

    this.clientService.provideFeedback(eventId, feedback).subscribe(() => {
      alert('Feedback submitted successfully');
      this.getEvents();
    });
  }

  // Logout function
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}

import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminApiService } from '../../services/admin-api.service';
import { AdminAuthService } from '../../services/admin-auth.service';
import { AdminOverview, SlotRequest } from '../../models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly auth = inject(AdminAuthService);

  loading = true;
  error = '';
  success = '';
  overview?: AdminOverview;
  bookings: Array<Record<string, unknown>> = [];
  adminName = this.auth.username() ?? 'Admin';
  slot: SlotRequest = {
    date: new Date().toISOString().slice(0, 10),
    safari: 'Morning Jungle Drive',
    startTime: '06:00',
    endTime: '09:00',
    remainingSeats: 18,
    status: 'Open',
  };

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.loading = true;
    this.error = '';
    this.api.getOverview().subscribe({
      next: (overview) => (this.overview = overview),
      error: () => (this.error = 'Admin backend not reachable. Start the Spring Boot app on port 8081.'),
    });
    this.api.getBookings().subscribe({
      next: (bookings) => {
        this.bookings = bookings;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  addSlot(): void {
    this.error = '';
    this.success = '';
    this.api.saveSlot(this.slot).subscribe({
      next: () => {
        this.success = 'Timetable slot saved successfully.';
        this.refresh();
      },
      error: () => (this.error = 'Could not save the slot.'),
    });
  }

  logout(): void {
    this.auth.logout();
  }
}

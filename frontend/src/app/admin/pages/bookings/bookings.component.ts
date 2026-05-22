import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { AdminSidebarComponent } from '../../components/sidebar/admin-sidebar.component';
import { AdminTopbarComponent } from '../../components/topbar/admin-topbar.component';
import { AdminApiService } from '../../services/admin-api.service';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-bookings-page',
  standalone: true,
  imports: [CommonModule, AdminSidebarComponent, AdminTopbarComponent],
  templateUrl: './bookings.component.html',
  styleUrl: './bookings.component.scss',
})
export class BookingsComponent implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly auth = inject(AdminAuthService);

  bookings: Array<Record<string, unknown>> = [];
  adminName = this.auth.username() ?? 'Admin';
  sidebarCollapsed = false;
  activeSection = 'bookings';
  sidebarItems = [
    { id: 'overview', label: 'Dashboard', detail: 'Live metrics and insights', icon: 'D', route: '/admin/dashboard' },
    { id: 'timings', label: 'Timetable', detail: 'Add and track safari slots', icon: 'T', route: '/admin/timetable' },
    { id: 'bookings', label: 'Bookings', detail: 'See guest requests', icon: 'B', route: '/admin/bookings' },
    { id: 'charts', label: 'Seat chart', detail: 'Availability by safari', icon: 'C', route: '/admin/charts' },
    { id: 'settings', label: 'Settings', detail: 'Session and admin controls', icon: 'S', route: '/admin/settings' },
  ];

  ngOnInit(): void {
    this.refresh();
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  refresh(): void {
    this.api.getBookings().subscribe((rows) => (this.bookings = rows));
  }

  logout(): void {
    this.auth.logout();
  }
}

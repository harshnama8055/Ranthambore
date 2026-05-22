import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { AdminSidebarComponent, AdminSidebarItem } from '../../components/sidebar/admin-sidebar.component';
import { AdminTopbarComponent } from '../../components/topbar/admin-topbar.component';
import { AdminApiService } from '../../services/admin-api.service';
import { AdminAuthService } from '../../services/admin-auth.service';
import { AdminOverview, SlotRequest, TimetableSlot } from '../../models';

interface QuickAction {
  label: string;
  detail: string;
  targetId: string;
}

interface SeatChartRow {
  label: string;
  value: number;
  total: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, AdminSidebarComponent, AdminTopbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class AdminDashboardComponent implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly auth = inject(AdminAuthService);

  loading = true;
  error = '';
  success = '';
  overview?: AdminOverview;
  bookings: Array<Record<string, unknown>> = [];
  timetable: TimetableSlot[] = [];
  adminName = this.auth.username() ?? 'Admin';
  activeSection = 'overview';
  sidebarCollapsed = false;
  sidebarItems: AdminSidebarItem[] = [
    { id: 'overview', label: 'Dashboard', detail: 'Live metrics and insights', icon: 'D', route: '/admin/dashboard' },
    { id: 'timings', label: 'Timetable', detail: 'Add and track safari slots', icon: 'T', route: '/admin/timetable' },
    { id: 'bookings', label: 'Bookings', detail: 'See guest requests', icon: 'B', route: '/admin/bookings' },
    { id: 'charts', label: 'Seat chart', detail: 'Availability by safari', icon: 'C', route: '/admin/charts' },
    { id: 'settings', label: 'Settings', detail: 'Session and admin controls', icon: 'S', route: '/admin/settings' },
  ];
  quickActions: QuickAction[] = [
    { label: 'Refresh data', detail: 'Pull the latest backend snapshot', targetId: 'overview' },
    { label: 'Add slot', detail: 'Jump to timetable form', targetId: 'timings' },
    { label: 'Seat chart', detail: 'Inspect live capacity bars', targetId: 'charts' },
  ];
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

  setActive(sectionId: string): void {
    this.activeSection = sectionId;
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  refresh(): void {
    this.loading = true;
    this.error = '';
    forkJoin({
      overview: this.api.getOverview(),
      bookings: this.api.getBookings(),
      timetable: this.api.getTimetable(),
    }).subscribe({
      next: ({ overview, bookings, timetable }) => {
        this.overview = overview;
        this.bookings = bookings;
        this.timetable = timetable;
        this.loading = false;
      },
      error: () => {
        this.error = 'Admin backend not reachable. Start the Spring Boot app on port 8080.';
        this.loading = false;
      },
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

  get seatChart(): SeatChartRow[] {
    return this.timetable.map((slot) => ({
      label: `${slot.safari} | ${slot.date}`,
      value: slot.remainingSeats,
      total: 20,
    }));
  }

  get bookingCount(): number {
    return this.bookings.length;
  }

  get itineraryCount(): number {
    return this.timetable.length;
  }

  get activeLabel(): string {
    return this.sidebarItems.find((item) => item.id === this.activeSection)?.label ?? 'Overview';
  }

  confirmLogout(): void {
    const ok = window.confirm('Are you sure you want to logout from the admin panel?');
    if (ok) {
      this.logout();
    }
  }

  logout(): void {
    this.auth.logout();
  }
}

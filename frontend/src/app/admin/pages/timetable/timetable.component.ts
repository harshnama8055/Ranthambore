import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminSidebarComponent } from '../../components/sidebar/admin-sidebar.component';
import { AdminTopbarComponent } from '../../components/topbar/admin-topbar.component';
import { AdminApiService } from '../../services/admin-api.service';
import { AdminAuthService } from '../../services/admin-auth.service';
import { SlotRequest } from '../../models';

@Component({
  selector: 'app-timetable-page',
  standalone: true,
  imports: [CommonModule, FormsModule, AdminSidebarComponent, AdminTopbarComponent],
  templateUrl: './timetable.component.html',
  styleUrl: './timetable.component.scss',
})
export class TimetableComponent implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly auth = inject(AdminAuthService);

  adminName = this.auth.username() ?? 'Admin';
  sidebarCollapsed = false;
  activeSection = 'timings';
  sidebarItems = [
    { id: 'overview', label: 'Dashboard', detail: 'Live metrics and insights', icon: 'D', route: '/admin/dashboard' },
    { id: 'timings', label: 'Timetable', detail: 'Add and track safari slots', icon: 'T', route: '/admin/timetable' },
    { id: 'bookings', label: 'Bookings', detail: 'See guest requests', icon: 'B', route: '/admin/bookings' },
    { id: 'charts', label: 'Seat chart', detail: 'Availability by safari', icon: 'C', route: '/admin/charts' },
    { id: 'settings', label: 'Settings', detail: 'Session and admin controls', icon: 'S', route: '/admin/settings' },
  ];
  slot: SlotRequest = {
    date: new Date().toISOString().slice(0, 10),
    safari: 'Morning Jungle Drive',
    startTime: '06:00',
    endTime: '09:00',
    remainingSeats: 18,
    status: 'Open',
  };

  ngOnInit(): void {}
  toggleSidebar(): void { this.sidebarCollapsed = !this.sidebarCollapsed; }
  save(): void {
    this.api.saveSlot(this.slot).subscribe();
  }

  refresh(): void {
    this.api.getTimetable().subscribe();
  }

  logout(): void {
    this.auth.logout();
  }
}

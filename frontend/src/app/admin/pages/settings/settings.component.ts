import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AdminSidebarComponent } from '../../components/sidebar/admin-sidebar.component';
import { AdminTopbarComponent } from '../../components/topbar/admin-topbar.component';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [CommonModule, AdminSidebarComponent, AdminTopbarComponent],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  private readonly auth = inject(AdminAuthService);
  adminName = this.auth.username() ?? 'Admin';
  sidebarCollapsed = false;
  activeSection = 'settings';
  sidebarItems = [
    { id: 'overview', label: 'Dashboard', detail: 'Live metrics and insights', icon: 'D', route: '/admin/dashboard' },
    { id: 'timings', label: 'Timetable', detail: 'Add and track safari slots', icon: 'T', route: '/admin/timetable' },
    { id: 'bookings', label: 'Bookings', detail: 'See guest requests', icon: 'B', route: '/admin/bookings' },
    { id: 'charts', label: 'Seat chart', detail: 'Availability by safari', icon: 'C', route: '/admin/charts' },
    { id: 'settings', label: 'Settings', detail: 'Session and admin controls', icon: 'S', route: '/admin/settings' },
  ];
  toggleSidebar(): void { this.sidebarCollapsed = !this.sidebarCollapsed; }
  logout(): void { this.auth.logout(); }
}

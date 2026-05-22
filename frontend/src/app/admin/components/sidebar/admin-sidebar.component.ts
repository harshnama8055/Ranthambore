import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface AdminSidebarItem {
  id: string;
  label: string;
  detail: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-sidebar.component.html',
  styleUrl: './admin-sidebar.component.scss',
})
export class AdminSidebarComponent {
  @Input() items: AdminSidebarItem[] = [];
  @Input() activeSection = 'overview';
  @Input() collapsed = false;
  @Input() adminName = 'Admin';

  @Output() sectionChange = new EventEmitter<string>();
  @Output() logout = new EventEmitter<void>();
  @Output() toggle = new EventEmitter<void>();
}

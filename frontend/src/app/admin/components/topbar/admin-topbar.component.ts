import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-admin-topbar',
  standalone: true,
  templateUrl: './admin-topbar.component.html',
  styleUrl: './admin-topbar.component.scss',
})
export class AdminTopbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() refresh = new EventEmitter<void>();
}

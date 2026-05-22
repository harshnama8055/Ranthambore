import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookingRequest } from '../../models';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.scss',
})
export class ContactSectionComponent {
  @Input({ required: true }) booking!: BookingRequest;
  @Input() loading = false;
  @Input() error = '';
  @Input() success = '';
  @Output() submitted = new EventEmitter<void>();
}

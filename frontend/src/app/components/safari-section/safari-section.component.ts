import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SafariPackage, TimetableSlot } from '../../models';

@Component({
  selector: 'app-safari-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './safari-section.component.html',
  styleUrl: './safari-section.component.scss',
})
export class SafariSectionComponent {
  @Input() safaris: SafariPackage[] = [];
  @Input() timetable: TimetableSlot[] = [];
  @Output() safariSelected = new EventEmitter<SafariPackage>();
  cardImages = ['assets/forest/safari.jpg', 'assets/forest/tiger.jpg', 'assets/forest/crocodile-9060546_1280.jpg'];

  readonly timetableRows = [
    { months: 'October 1st - October 31st', morning: '6:30 AM - 10:00 AM', afternoon: '2:30 PM - 6:00 PM' },
    { months: 'November 1st - January 31st', morning: '7:00 AM - 10:30 AM', afternoon: '2:00 PM - 5:30 PM' },
    { months: 'February 1st - March 31st', morning: '6:30 AM - 10:00 AM', afternoon: '2:30 PM - 6:00 PM' },
    { months: 'April 1st - May 15th', morning: '6:00 AM - 9:30 AM', afternoon: '3:00 PM - 6:30 PM' },
    { months: 'May 16th - June 30th', morning: '6:00 AM - 9:30 AM', afternoon: '3:30 PM - 7:00 PM' },
  ];

  chooseSafari(safari: SafariPackage): void {
    this.safariSelected.emit(safari);
  }
}

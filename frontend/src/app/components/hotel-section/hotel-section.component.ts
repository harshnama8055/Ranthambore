import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { HotelRoom } from '../../models';

@Component({
  selector: 'app-hotel-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hotel-section.component.html',
  styleUrl: './hotel-section.component.scss',
})
export class HotelSectionComponent {
  @Input() hotels: HotelRoom[] = [];
  @Output() hotelSelected = new EventEmitter<HotelRoom>();
  cardImages = ['assets/forest/waterfall.jpeg', 'assets/forest/tree.jpg', 'assets/forest/forest.webp'];

  chooseHotel(hotel: HotelRoom): void {
    this.hotelSelected.emit(hotel);
  }
}

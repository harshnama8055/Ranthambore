import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FooterComponent } from '../../components/footer/footer.component';
import { HotelSectionComponent } from '../../components/hotel-section/hotel-section.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { BookingApiService } from '../../booking-api.service';
import { HotelRoom, HomeResponse } from '../../models';

@Component({
  selector: 'app-hotel-page',
  standalone: true,
  imports: [CommonModule, NavbarComponent, HotelSectionComponent, FooterComponent],
  templateUrl: './hotel-page.component.html',
  styleUrl: './hotel-page.component.scss',
})
export class HotelPageComponent implements OnInit {
  private readonly api = inject(BookingApiService);
  home?: HomeResponse;
  loading = true;
  error = '';

  ngOnInit(): void {
    this.api.getHome().subscribe({
      next: (home) => {
        this.home = home;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'Backend not reachable. Start the Spring Boot app on port 8080.';
      },
    });
  }

  selectHotel(hotel: HotelRoom): void {
    localStorage.setItem('selectedHotel', JSON.stringify(hotel));
  }
}

import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookingApiService } from '../../booking-api.service';
import { BookingRequest, HotelRoom, HomeResponse, SafariPackage } from '../../models';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { HeroSectionComponent } from '../../components/hero-section/hero-section.component';
import { SafariSectionComponent } from '../../components/safari-section/safari-section.component';
import { HotelSectionComponent } from '../../components/hotel-section/hotel-section.component';
import { ExplorerSectionComponent } from '../../components/explorer-section/explorer-section.component';
import { ContactSectionComponent } from '../../components/contact-section/contact-section.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent,
    HeroSectionComponent,
    SafariSectionComponent,
    HotelSectionComponent,
    ExplorerSectionComponent,
    ContactSectionComponent,
    FooterComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent implements OnInit {
  private readonly api = inject(BookingApiService);

  readonly defaultTitle = 'Ranthambhore Wildlife Booking';
  readonly defaultSubtitle =
    'Plan jungle safaris, choose a stay, and book from a friendly green-themed travel experience built for mobile and desktop.';

  loading = true;
  error = '';
  success = '';
  selection = '';
  home?: HomeResponse;
  booking: BookingRequest = {
    guestName: '',
    mobile: '',
    email: '',
    bookingType: 'safari',
    packageId: 1,
    roomId: 1,
    date: new Date().toISOString().slice(0, 10),
    guests: 2,
    notes: '',
  };

  ngOnInit(): void {
    this.api.getHome().subscribe({
      next: (home) => {
        this.home = home;
        this.loading = false;
        this.booking.packageId = home.safaris[0]?.id ?? 1;
        this.booking.roomId = home.hotels[0]?.id ?? 1;
      },
      error: () => {
        this.loading = false;
        this.error = 'Backend not reachable. Start the Spring Boot app on port 8080.';
      },
    });
  }

  submit(): void {
    this.error = '';
    this.success = '';
    this.api.createBooking(this.booking).subscribe({
      next: (response) => {
        this.success = `${response.message} Ref: ${response.reference}`;
      },
      error: () => {
        this.error = 'Booking request failed. Please try again.';
      },
    });
  }

  selectSafari(safari: SafariPackage): void {
    this.booking.bookingType = 'safari';
    this.booking.packageId = safari.id;
    this.booking.roomId = undefined;
    this.booking.packageName = safari.name;
    this.booking.time = safari.time;
    this.booking.amount = safari.price;
    this.booking.notes = `Safari package selected: ${safari.name} at ${safari.time}.`;
    this.selection = `${safari.name} selected at ${safari.time} for ₹${safari.price}.`;
    this.success = this.selection;
    this.scrollToBooking();
  }

  selectHotel(hotel: HotelRoom): void {
    this.booking.bookingType = 'hotel';
    this.booking.roomId = hotel.id;
    this.booking.packageId = undefined;
    this.booking.packageName = hotel.name;
    this.booking.time = 'Check-in 12:00 PM';
    this.booking.amount = hotel.pricePerNight;
    this.booking.notes = `Hotel selected: ${hotel.name} (${hotel.category}).`;
    this.selection = `${hotel.name} selected for ₹${hotel.pricePerNight} per night.`;
    this.success = this.selection;
    this.scrollToBooking();
  }

  private scrollToBooking(): void {
    document.getElementById('content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

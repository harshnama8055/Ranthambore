import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { BookingApiService } from '../../booking-api.service';
import { BookingRequest, HomeResponse } from '../../models';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ContactSectionComponent } from '../../components/contact-section/contact-section.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [CommonModule, NavbarComponent, ContactSectionComponent, FooterComponent],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss',
})
export class ContactPageComponent implements OnInit {
  private readonly api = inject(BookingApiService);
  home?: HomeResponse;
  loading = true;
  error = '';
  success = '';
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
      next: (response) => (this.success = `${response.message} Ref: ${response.reference}`),
      error: () => (this.error = 'Booking request failed. Please try again.'),
    });
  }
}

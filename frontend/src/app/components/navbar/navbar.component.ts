import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BookingApiService } from '../../booking-api.service';
import { HomeResponse, SafariPackage, HotelRoom, TimetableSlot } from '../../models';

type SearchResult = {
  kind: 'Safari' | 'Hotel' | 'Zone' | 'Time';
  title: string;
  detail: string;
  route: string;
};

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  private readonly api = inject(BookingApiService);
  private readonly router = inject(Router);

  searchText = '';
  searchOpen = false;
  loading = true;
  home?: HomeResponse;
  results: SearchResult[] = [];

  ngOnInit(): void {
    this.api.getHome().subscribe({
      next: (home) => {
        this.home = home;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  onSearchChange(): void {
    const query = this.searchText.trim().toLowerCase();
    const items = this.buildSearchIndex();

    if (!query) {
      this.results = [];
      this.searchOpen = false;
      return;
    }

    this.results = items.filter((item) =>
      [item.kind, item.title, item.detail].some((field) => field.toLowerCase().includes(query)),
    );
    this.searchOpen = this.results.length > 0;
  }

  submitSearch(): void {
    if (this.results.length > 0) {
      this.selectResult(this.results[0]);
    }
  }

  selectResult(result: SearchResult): void {
    this.searchText = result.title;
    this.searchOpen = false;
    void this.router.navigateByUrl(result.route);
  }

  goToContact(): void {
    void this.router.navigateByUrl('/contact');
  }

  goToHotels(): void {
    void this.router.navigateByUrl('/hotel');
  }

  goToSafari(): void {
    void this.router.navigateByUrl('/safari');
  }

  private buildSearchIndex(): SearchResult[] {
    const safaris = this.home?.safaris ?? [];
    const hotels = this.home?.hotels ?? [];
    const timetable = this.home?.timetable ?? [];

    return [
      ...safaris.map((safari: SafariPackage) => ({
        kind: 'Safari' as const,
        title: safari.name,
        detail: `${safari.time} · ₹${safari.price} · ${safari.availableSeats} seats`,
        route: '/safari',
      })),
      ...hotels.map((hotel: HotelRoom) => ({
        kind: 'Hotel' as const,
        title: hotel.name,
        detail: `${hotel.category} · ₹${hotel.pricePerNight} per night`,
        route: '/hotel',
      })),
      ...timetable.map((slot: TimetableSlot) => ({
        kind: 'Time' as const,
        title: slot.safari,
        detail: `${slot.date} · ${slot.startTime} - ${slot.endTime} · ${slot.remainingSeats} seats`,
        route: '/safari',
      })),
      {
        kind: 'Zone',
        title: 'Forest Zone',
        detail: 'Search safari zone, hotel name, package, and timetable items',
        route: '/explorer',
      },
    ];
  }
}

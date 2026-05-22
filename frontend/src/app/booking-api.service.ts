import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BookingRequest, BookingResponse, HomeResponse } from './models';

@Injectable({ providedIn: 'root' })
export class BookingApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/public';

  getHome() {
    return this.http.get<HomeResponse>(`${this.baseUrl}/home`);
  }

  createBooking(payload: BookingRequest) {
    return this.http.post<BookingResponse>(`${this.baseUrl}/bookings`, payload);
  }
}

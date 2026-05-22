import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AdminAuthService } from './admin-auth.service';
import { AdminOverview, SlotRequest, TimetableSlot } from '../models';

@Injectable({ providedIn: 'root' })
export class AdminApiService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AdminAuthService);
  private readonly baseUrl = 'http://localhost:8080/api/admin';

  private headers() {
    const token = this.auth.token();
    return token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : null;
  }

  getOverview() {
    const headers = this.headers();
    return this.http.get<AdminOverview>(`${this.baseUrl}/overview`, headers ? { headers } : {});
  }

  getBookings() {
    const headers = this.headers();
    return this.http.get<Array<Record<string, unknown>>>(`${this.baseUrl}/bookings`, headers ? { headers } : {});
  }

  getTimetable() {
    const headers = this.headers();
    return this.http.get<TimetableSlot[]>(`${this.baseUrl}/timetable`, headers ? { headers } : {});
  }

  saveSlot(payload: SlotRequest) {
    const headers = this.headers();
    return this.http.post(`${this.baseUrl}/timetable`, payload, headers ? { headers } : {});
  }
}

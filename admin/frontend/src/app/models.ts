export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  username: string;
  tokenType: string;
  accessToken: string;
  expiresAt: number;
}

export interface TimetableSlot {
  id: number;
  date: string;
  safari: string;
  startTime: string;
  endTime: string;
  remainingSeats: number;
  status: string;
}

export interface AdminOverview {
  bookings: number;
  safariSlots: number;
  hotelPackages: number;
  soldOutSlots: number;
}

export interface SlotRequest {
  date: string;
  safari: string;
  startTime: string;
  endTime: string;
  remainingSeats: number;
  status: string;
}

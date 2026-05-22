export interface SafariPackage {
  id: number;
  name: string;
  time: string;
  note: string;
  price: number;
  availableSeats: number;
}

export interface HotelRoom {
  id: number;
  name: string;
  category: string;
  pricePerNight: number;
  description: string;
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

export interface HomeResponse {
  title: string;
  subtitle: string;
  safaris: SafariPackage[];
  hotels: HotelRoom[];
  timetable: TimetableSlot[];
  stats: Record<string, number>;
}

export interface BookingRequest {
  guestName: string;
  mobile: string;
  email: string;
  bookingType: 'safari' | 'hotel';
  packageId?: number;
  roomId?: number;
  packageName?: string;
  time?: string;
  amount?: number;
  date: string;
  guests: number;
  notes: string;
}

export interface BookingResponse {
  bookingId: number;
  reference: string;
  message: string;
}

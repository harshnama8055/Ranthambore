package com.ranthambhore.service;

import com.ranthambhore.model.AdminOverviewResponse;
import com.ranthambhore.model.BookingRequest;
import com.ranthambhore.model.BookingResponse;
import com.ranthambhore.model.HotelRoomDto;
import com.ranthambhore.model.HomeResponse;
import com.ranthambhore.model.SafariPackageDto;
import com.ranthambhore.model.TimetableSlotDto;
import com.ranthambhore.model.TimetableUpdateRequest;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;

@Service
public class RanthambhoreService {
  private final AtomicInteger bookingSequence = new AtomicInteger(1000);
  private final AtomicInteger slotSequence = new AtomicInteger(3);
  private final List<SafariPackageDto> safaris = new ArrayList<>(List.of(
      new SafariPackageDto(1, "Morning Jungle Drive", "06:00 AM", "Best light for wildlife photography.", 6500, 18),
      new SafariPackageDto(2, "Afternoon Heritage Safari", "02:30 PM", "Relaxed drive through quieter zones.", 5800, 12),
      new SafariPackageDto(3, "Sunset Canter", "05:00 PM", "Perfect for a scenic evening outing.", 7200, 8)
  ));
  private final List<HotelRoomDto> hotels = new ArrayList<>(List.of(
      new HotelRoomDto(1, "Tiger Horizon Resort", "Luxury", 9200, "Pool access, jungle-view dining, and pickup support."),
      new HotelRoomDto(2, "Forest Edge Lodge", "Boutique", 6400, "Near the gate with breakfast included."),
      new HotelRoomDto(3, "Stone Trail Stay", "Family", 4800, "Comfortable family rooms with flexible check-in.")
  ));
  private final List<TimetableSlotDto> timetable = new ArrayList<>(List.of(
      new TimetableSlotDto(1, "2026-05-21", "Morning Jungle Drive", "06:00", "09:00", 18, "Open"),
      new TimetableSlotDto(2, "2026-05-21", "Afternoon Heritage Safari", "14:30", "17:30", 12, "Open")
  ));
  private final List<Map<String, Object>> bookings = new ArrayList<>();

  public synchronized HomeResponse home() {
    Map<String, Integer> stats = new LinkedHashMap<>();
    stats.put("safaris", safaris.size());
    stats.put("hotels", hotels.size());
    stats.put("slots", timetable.size());
    return new HomeResponse(
        "Ranthambhore safari and hotel booking",
        "Book wildlife drives, nearby stays, and a live timetable from one responsive interface.",
        new ArrayList<>(safaris),
        new ArrayList<>(hotels),
        new ArrayList<>(timetable),
        stats
    );
  }

  public synchronized BookingResponse createBooking(BookingRequest request) {
    int bookingId = bookingSequence.incrementAndGet();
    String reference = "RBT-" + bookingId;
    Map<String, Object> item = new LinkedHashMap<>();
    item.put("bookingId", bookingId);
    item.put("reference", reference);
    item.put("guestName", request.guestName());
    item.put("bookingType", request.bookingType());
    item.put("packageId", request.packageId());
    item.put("roomId", request.roomId());
    item.put("packageName", request.packageName());
    item.put("time", request.time());
    item.put("amount", request.amount());
    item.put("date", request.date());
    item.put("guests", request.guests());
    item.put("notes", request.notes());
    bookings.add(item);
    return new BookingResponse(bookingId, reference, "Booking received successfully");
  }

  public synchronized AdminOverviewResponse overview() {
    long soldOut = timetable.stream().filter(slot -> slot.remainingSeats() == 0).count();
    return new AdminOverviewResponse(bookings.size(), timetable.size(), hotels.size(), (int) soldOut);
  }

  public synchronized List<Map<String, Object>> bookings() {
    return bookings.stream().map(LinkedHashMap::new).collect(Collectors.toList());
  }

  public synchronized List<TimetableSlotDto> timetable() {
    return new ArrayList<>(timetable);
  }

  public synchronized TimetableSlotDto addSlot(TimetableUpdateRequest request) {
    int id = slotSequence.incrementAndGet();
    TimetableSlotDto slot = new TimetableSlotDto(id, request.date(), request.safari(), request.startTime(), request.endTime(), request.remainingSeats(), request.status());
    timetable.add(slot);
    return slot;
  }
}

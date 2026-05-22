package com.ranthambhore.admin.controller;

import com.ranthambhore.admin.model.AdminOverviewResponse;
import com.ranthambhore.admin.model.BookingRequest;
import com.ranthambhore.admin.model.BookingResponse;
import com.ranthambhore.admin.model.HomeResponse;
import com.ranthambhore.admin.model.TimetableSlotDto;
import com.ranthambhore.admin.model.TimetableUpdateRequest;
import com.ranthambhore.admin.service.RanthambhoreService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ApiController {
  private final RanthambhoreService service;

  public ApiController(RanthambhoreService service) {
    this.service = service;
  }

  @GetMapping("/public/home")
  public HomeResponse home() {
    return service.home();
  }

  @PostMapping("/public/bookings")
  public BookingResponse booking(@Valid @RequestBody BookingRequest request) {
    return service.createBooking(request);
  }

  @GetMapping("/admin/overview")
  public AdminOverviewResponse overview() {
    return service.overview();
  }

  @GetMapping("/admin/bookings")
  public List<Map<String, Object>> bookings() {
    return service.bookings();
  }

  @PostMapping("/admin/timetable")
  public TimetableSlotDto timetable(@Valid @RequestBody TimetableUpdateRequest request) {
    return service.addSlot(request);
  }
}

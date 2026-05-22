package com.ranthambhore.controller;

import com.ranthambhore.model.AdminOverviewResponse;
import com.ranthambhore.model.TimetableSlotDto;
import com.ranthambhore.model.TimetableUpdateRequest;
import com.ranthambhore.service.RanthambhoreService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
  private final RanthambhoreService service;

  public AdminController(RanthambhoreService service) {
    this.service = service;
  }

  @GetMapping("/overview")
  public AdminOverviewResponse overview() {
    return service.overview();
  }

  @GetMapping("/timetable")
  public List<TimetableSlotDto> timetable() {
    return service.timetable();
  }

  @GetMapping("/bookings")
  public List<Map<String, Object>> bookings() {
    return service.bookings();
  }

  @PostMapping("/timetable")
  public TimetableSlotDto timetable(@Valid @RequestBody TimetableUpdateRequest request) {
    return service.addSlot(request);
  }
}

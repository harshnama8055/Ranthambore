package com.ranthambhore.controller;

import com.ranthambhore.model.BookingRequest;
import com.ranthambhore.model.BookingResponse;
import com.ranthambhore.model.HomeResponse;
import com.ranthambhore.service.RanthambhoreService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
public class PublicController {
  private final RanthambhoreService service;

  public PublicController(RanthambhoreService service) {
    this.service = service;
  }

  @GetMapping("/home")
  public HomeResponse home() {
    return service.home();
  }

  @PostMapping("/bookings")
  public BookingResponse booking(@Valid @RequestBody BookingRequest request) {
    return service.createBooking(request);
  }
}

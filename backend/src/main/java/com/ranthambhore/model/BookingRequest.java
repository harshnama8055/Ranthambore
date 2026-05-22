package com.ranthambhore.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record BookingRequest(
    @NotBlank String guestName,
    @NotBlank String mobile,
    @Email String email,
    @NotBlank String bookingType,
    Integer packageId,
    Integer roomId,
    String packageName,
    String time,
    Double amount,
    @NotBlank String date,
    @Min(1) int guests,
    String notes) {}

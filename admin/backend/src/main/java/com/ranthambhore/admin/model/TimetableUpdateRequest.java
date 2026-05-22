package com.ranthambhore.admin.model;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record TimetableUpdateRequest(
    @NotBlank String date,
    @NotBlank String safari,
    @NotBlank String startTime,
    @NotBlank String endTime,
    @Min(0) int remainingSeats,
    @NotBlank String status) {}

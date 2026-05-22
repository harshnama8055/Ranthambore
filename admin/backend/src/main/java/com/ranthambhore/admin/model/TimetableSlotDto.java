package com.ranthambhore.admin.model;

public record TimetableSlotDto(int id, String date, String safari, String startTime, String endTime, int remainingSeats, String status) {}

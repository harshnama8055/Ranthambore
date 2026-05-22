package com.ranthambhore.admin.model;

import java.util.List;
import java.util.Map;

public record HomeResponse(
    String title,
    String subtitle,
    List<SafariPackageDto> safaris,
    List<HotelRoomDto> hotels,
    List<TimetableSlotDto> timetable,
    Map<String, Integer> stats) {}

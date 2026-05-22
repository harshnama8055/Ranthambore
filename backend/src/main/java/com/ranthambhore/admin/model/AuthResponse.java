package com.ranthambhore.admin.model;

public record AuthResponse(
    String username,
    String tokenType,
    String accessToken,
    long expiresAt) {}

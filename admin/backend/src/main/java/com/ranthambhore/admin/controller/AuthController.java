package com.ranthambhore.admin.controller;

import com.ranthambhore.admin.model.AuthRequest;
import com.ranthambhore.admin.model.AuthResponse;
import com.ranthambhore.admin.security.AdminAuthService;
import com.ranthambhore.admin.security.AdminTokenService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
  private final AdminAuthService authService;
  private final AdminTokenService tokenService;

  public AuthController(AdminAuthService authService, AdminTokenService tokenService) {
    this.authService = authService;
    this.tokenService = tokenService;
  }

  @PostMapping("/login")
  public AuthResponse login(@Valid @RequestBody AuthRequest request) {
    if (!authService.matches(request.username(), request.password())) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password");
    }
    String token = tokenService.createToken(request.username());
    return new AuthResponse(request.username(), "Bearer", token, tokenService.expiresAtFromNow());
  }
}

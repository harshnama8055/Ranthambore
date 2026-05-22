package com.ranthambhore.admin.config;

import com.ranthambhore.admin.security.AdminAuthService;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminDataInitializer {
  private final AdminAuthService authService;
  private final PasswordEncoder passwordEncoder;
  private final String username;
  private final String password;

  public AdminDataInitializer(
      AdminAuthService authService,
      PasswordEncoder passwordEncoder,
      @Value("${admin.auth.username:admin}") String username,
      @Value("${admin.auth.password:Admin@123}") String password) {
    this.authService = authService;
    this.passwordEncoder = passwordEncoder;
    this.username = username;
    this.password = password;
  }

  @PostConstruct
  public void seedDefaultAdmin() {
    authService.createOrUpdateDefaultAdmin(username, passwordEncoder.encode(password));
  }
}

package com.ranthambhore.admin.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class AdminAuthService {
  private final String username;
  private final String password;

  public AdminAuthService(
      @Value("${admin.auth.username}") String username,
      @Value("${admin.auth.password}") String password) {
    this.username = username;
    this.password = password;
  }

  public boolean matches(String suppliedUsername, String suppliedPassword) {
    return username.equals(suppliedUsername) && password.equals(suppliedPassword);
  }

  public String username() {
    return username;
  }
}

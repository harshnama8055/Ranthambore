package com.ranthambhore.admin.security;

import com.ranthambhore.admin.model.AdminUser;
import com.ranthambhore.admin.repository.AdminUserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AdminAuthService {
  private final AdminUserRepository userRepository;
  private final PasswordEncoder passwordEncoder;

  public AdminAuthService(AdminUserRepository userRepository, PasswordEncoder passwordEncoder) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
  }

  public boolean matches(String suppliedUsername, String suppliedPassword) {
    return userRepository.findByUsername(suppliedUsername)
        .map(user -> passwordEncoder.matches(suppliedPassword, user.getPasswordHash()))
        .orElse(false);
  }

  public String username() {
    return "admin";
  }

  public AdminUser createOrUpdateDefaultAdmin(String username, String passwordHash) {
    return userRepository.findByUsername(username)
        .map(existing -> {
          existing.setPasswordHash(passwordHash);
          existing.setRole("ROLE_ADMIN");
          return userRepository.save(existing);
        })
        .orElseGet(() -> userRepository.save(new AdminUser(username, passwordHash, "ROLE_ADMIN")));
  }
}

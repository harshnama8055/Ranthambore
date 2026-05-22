package com.ranthambhore.admin.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;

@Service
public class AdminTokenService {
  private static final String HMAC_ALGO = "HmacSHA256";
  private final byte[] secret;
  private final long ttlMillis;

  public AdminTokenService(
      @Value("${admin.auth.secret}") String secret,
      @Value("${admin.auth.ttl-minutes}") long ttlMinutes) {
    this.secret = secret.getBytes(StandardCharsets.UTF_8);
    this.ttlMillis = ttlMinutes * 60_000L;
  }

  public String createToken(String username) {
    long expiresAt = Instant.now().toEpochMilli() + ttlMillis;
    String payload = username + ":" + expiresAt;
    String encodedPayload = Base64.getUrlEncoder().withoutPadding()
        .encodeToString(payload.getBytes(StandardCharsets.UTF_8));
    String signature = sign(encodedPayload);
    return encodedPayload + "." + signature;
  }

  public boolean isValid(String token) {
    return parseUsername(token) != null;
  }

  public String parseUsername(String token) {
    String[] parts = token.split("\\.");
    if (parts.length != 2) {
      return null;
    }
    String payload = parts[0];
    if (!sign(payload).equals(parts[1])) {
      return null;
    }
    String decoded = new String(Base64.getUrlDecoder().decode(payload), StandardCharsets.UTF_8);
    String[] values = decoded.split(":");
    if (values.length != 2) {
      return null;
    }
    long expiresAt;
    try {
      expiresAt = Long.parseLong(values[1]);
    } catch (NumberFormatException ex) {
      return null;
    }
    if (Instant.now().toEpochMilli() > expiresAt) {
      return null;
    }
    return values[0];
  }

  public long expiresAtFromNow() {
    return Instant.now().toEpochMilli() + ttlMillis;
  }

  private String sign(String value) {
    try {
      Mac mac = Mac.getInstance(HMAC_ALGO);
      mac.init(new SecretKeySpec(secret, HMAC_ALGO));
      byte[] result = mac.doFinal(value.getBytes(StandardCharsets.UTF_8));
      return Base64.getUrlEncoder().withoutPadding().encodeToString(result);
    } catch (Exception ex) {
      throw new IllegalStateException("Unable to sign token", ex);
    }
  }
}

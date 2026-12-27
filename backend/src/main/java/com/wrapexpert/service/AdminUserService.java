package com.wrapexpert.service;

import com.wrapexpert.dto.AuthResponse;
import com.wrapexpert.entity.AdminUser;
import com.wrapexpert.repository.AdminUserRepository;
import com.wrapexpert.security.CustomUserDetailsService;
import com.wrapexpert.security.JwtService;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminUserService {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final CustomUserDetailsService userDetailsService;
    private final JwtService jwtService;

    public AdminUserService(AdminUserRepository adminUserRepository,
                            PasswordEncoder passwordEncoder,
                            CustomUserDetailsService userDetailsService,
                            JwtService jwtService) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.userDetailsService = userDetailsService;
        this.jwtService = jwtService;
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> listAllUsers() {
        return adminUserRepository.findAll().stream().map(this::toSafeMap).collect(Collectors.toList());
    }

    public AuthResponse updateOwnCredentials(String currentUsername,
                                             String currentPassword,
                                             String newUsername,
                                             String newEmail,
                                             String newPassword) {
        AdminUser user = adminUserRepository.findByUsername(currentUsername)
                .orElseThrow(() -> new IllegalArgumentException("User account not found."));

        if (currentPassword == null || !passwordEncoder.matches(currentPassword, user.getPasswordHash())) {
            throw new IllegalArgumentException("Current password is incorrect.");
        }

        if (newUsername != null && !newUsername.trim().isEmpty()) {
            String trimmed = newUsername.trim();
            if (!trimmed.equals(user.getUsername()) && adminUserRepository.existsByUsername(trimmed)) {
                throw new IllegalArgumentException("Username '" + trimmed + "' is already taken.");
            }
            user.setUsername(trimmed);
        }

        if (newEmail != null && !newEmail.trim().isEmpty()) {
            String trimmedEmail = newEmail.trim();
            if (!trimmedEmail.equalsIgnoreCase(user.getEmail()) && adminUserRepository.existsByEmail(trimmedEmail)) {
                throw new IllegalArgumentException("Email '" + trimmedEmail + "' is already in use.");
            }
            user.setEmail(trimmedEmail);
        }

        if (newPassword != null && !newPassword.trim().isEmpty()) {
            if (newPassword.trim().length() < 6) {
                throw new IllegalArgumentException("New password must be at least 6 characters long.");
            }
            user.setPasswordHash(passwordEncoder.encode(newPassword.trim()));
        }

        user = adminUserRepository.save(user);
        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getUsername());
        String freshToken = jwtService.generateToken(userDetails);

        return new AuthResponse(freshToken, user.getUsername(), user.getEmail(), user.getRole());
    }

    public Map<String, Object> createUser(String username, String email, String password, String role) {
        if (username == null || username.trim().length() < 3) {
            throw new IllegalArgumentException("Username must be at least 3 characters.");
        }
        if (email == null || !email.contains("@")) {
            throw new IllegalArgumentException("Valid email address is required.");
        }
        if (password == null || password.length() < 6) {
            throw new IllegalArgumentException("Password must be at least 6 characters.");
        }

        String cleanUsername = username.trim();
        String cleanEmail = email.trim();

        if (adminUserRepository.existsByUsername(cleanUsername)) {
            throw new IllegalArgumentException("Username '" + cleanUsername + "' already exists.");
        }
        if (adminUserRepository.existsByEmail(cleanEmail)) {
            throw new IllegalArgumentException("Email '" + cleanEmail + "' is already registered.");
        }

        String normalizedRole = "ROLE_STAFF";
        if (role != null && role.toUpperCase().contains("ADMIN")) {
            normalizedRole = "ROLE_ADMIN";
        }

        AdminUser created = new AdminUser(
                cleanUsername,
                passwordEncoder.encode(password),
                cleanEmail,
                normalizedRole
        );
        created.setCreatedAt(LocalDateTime.now());
        return toSafeMap(adminUserRepository.save(created));
    }

    public Map<String, Object> toggleEnabled(Long id, String actingUsername) {
        AdminUser target = adminUserRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        if (target.getUsername().equals(actingUsername)) {
            throw new IllegalArgumentException("You cannot disable your own active account.");
        }

        target.setEnabled(!target.isEnabled());
        return toSafeMap(adminUserRepository.save(target));
    }

    public void resetUserPassword(Long id, String newPassword) {
        if (newPassword == null || newPassword.trim().length() < 6) {
            throw new IllegalArgumentException("Password must be at least 6 characters.");
        }
        AdminUser target = adminUserRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        target.setPasswordHash(passwordEncoder.encode(newPassword.trim()));
        adminUserRepository.save(target);
    }

    public void deleteUser(Long id, String actingUsername) {
        AdminUser target = adminUserRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        if (target.getUsername().equals(actingUsername)) {
            throw new IllegalArgumentException("You cannot delete your own active account.");
        }
        adminUserRepository.delete(target);
    }

    private Map<String, Object> toSafeMap(AdminUser u) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", u.getId());
        m.put("username", u.getUsername());
        m.put("email", u.getEmail());
        m.put("role", u.getRole());
        m.put("enabled", u.isEnabled());
        m.put("createdAt", u.getCreatedAt());
        m.put("lastLogin", u.getLastLogin());
        return m;
    }
}

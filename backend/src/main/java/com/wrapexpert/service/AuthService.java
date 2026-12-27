package com.wrapexpert.service;

import com.wrapexpert.dto.AuthRequest;
import com.wrapexpert.dto.AuthResponse;
import com.wrapexpert.entity.AdminUser;
import com.wrapexpert.repository.AdminUserRepository;
import com.wrapexpert.security.CustomUserDetailsService;
import com.wrapexpert.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@Transactional
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;
    private final JwtService jwtService;
    private final AdminUserRepository adminUserRepository;

    public AuthService(AuthenticationManager authenticationManager,
                       CustomUserDetailsService userDetailsService,
                       JwtService jwtService,
                       AdminUserRepository adminUserRepository) {
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
        this.jwtService = jwtService;
        this.adminUserRepository = adminUserRepository;
    }

    public AuthResponse login(AuthRequest request) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );

        UserDetails userDetails = userDetailsService.loadUserByUsername(request.getUsername());
        String token = jwtService.generateToken(userDetails);

        AdminUser adminUser = adminUserRepository.findByUsername(request.getUsername())
                .or(() -> adminUserRepository.findByEmail(request.getUsername()))
                .orElse(null);

        if (adminUser != null) {
            adminUser.setLastLogin(LocalDateTime.now());
            adminUserRepository.save(adminUser);
        }

        return new AuthResponse(
                token,
                userDetails.getUsername(),
                adminUser != null ? adminUser.getEmail() : "",
                adminUser != null ? adminUser.getRole() : "ROLE_ADMIN"
        );
    }
}

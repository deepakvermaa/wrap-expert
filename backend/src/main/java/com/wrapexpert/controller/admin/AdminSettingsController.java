package com.wrapexpert.controller.admin;

import com.wrapexpert.dto.CompanySettingsDto;
import com.wrapexpert.service.CompanySettingsService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/settings")
@PreAuthorize("hasAnyRole('ADMIN')")
public class AdminSettingsController {

    private final CompanySettingsService settingsService;

    public AdminSettingsController(CompanySettingsService settingsService) {
        this.settingsService = settingsService;
    }

    @GetMapping
    public ResponseEntity<CompanySettingsDto> getSettings() {
        return ResponseEntity.ok(settingsService.getSettings());
    }

    @PutMapping
    public ResponseEntity<CompanySettingsDto> updateSettings(@Valid @RequestBody CompanySettingsDto dto) {
        return ResponseEntity.ok(settingsService.updateSettings(dto));
    }
}

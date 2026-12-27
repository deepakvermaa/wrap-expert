package com.wrapexpert.controller;

import com.wrapexpert.dto.CompanySettingsDto;
import com.wrapexpert.service.CompanySettingsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/settings")
public class SettingsController {

    private final CompanySettingsService settingsService;

    public SettingsController(CompanySettingsService settingsService) {
        this.settingsService = settingsService;
    }

    @GetMapping
    public ResponseEntity<CompanySettingsDto> getCompanySettings() {
        return ResponseEntity.ok(settingsService.getSettings());
    }
}

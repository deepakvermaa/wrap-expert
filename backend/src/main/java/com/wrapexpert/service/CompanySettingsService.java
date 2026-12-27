package com.wrapexpert.service;

import com.wrapexpert.dto.CompanySettingsDto;
import com.wrapexpert.entity.CompanySettings;
import com.wrapexpert.repository.CompanySettingsRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class CompanySettingsService {

    private final CompanySettingsRepository settingsRepository;

    public CompanySettingsService(CompanySettingsRepository settingsRepository) {
        this.settingsRepository = settingsRepository;
    }

    @Transactional(readOnly = true)
    public CompanySettingsDto getSettings() {
        CompanySettings settings = settingsRepository.findFirstByOrderByIdAsc()
                .orElseGet(() -> settingsRepository.save(new CompanySettings()));
        return toDto(settings);
    }

    public CompanySettingsDto updateSettings(CompanySettingsDto dto) {
        CompanySettings settings = settingsRepository.findFirstByOrderByIdAsc()
                .orElseGet(CompanySettings::new);

        settings.setBusinessName(dto.getBusinessName());
        settings.setBrandName(dto.getBrandName());
        settings.setRegisteredAddress(dto.getRegisteredAddress());
        settings.setEmail(dto.getEmail());
        settings.setPhoneNumber(dto.getPhoneNumber());
        settings.setWhatsappNumber(dto.getWhatsappNumber());
        settings.setGstNumber(dto.getGstNumber());
        settings.setWorkingHours(dto.getWorkingHours());
        settings.setAboutSummary(dto.getAboutSummary());
        if (dto.getOwnerName() != null && !dto.getOwnerName().isBlank()) {
            settings.setOwnerName(dto.getOwnerName().trim());
        }
        settings.setOwnerPhotoUrl(dto.getOwnerPhotoUrl());

        return toDto(settingsRepository.save(settings));
    }

    public CompanySettingsDto toDto(CompanySettings s) {
        CompanySettingsDto dto = new CompanySettingsDto();
        dto.setId(s.getId());
        dto.setBusinessName(s.getBusinessName());
        dto.setBrandName(s.getBrandName());
        dto.setRegisteredAddress(s.getRegisteredAddress());
        dto.setEmail(s.getEmail());
        dto.setPhoneNumber(s.getPhoneNumber());
        dto.setWhatsappNumber(s.getWhatsappNumber());
        dto.setGstNumber(s.getGstNumber());
        dto.setWorkingHours(s.getWorkingHours());
        dto.setAboutSummary(s.getAboutSummary());
        dto.setOwnerName(s.getOwnerName() != null && !s.getOwnerName().isBlank() ? s.getOwnerName() : "Vijay Shankar Verma");
        dto.setOwnerPhotoUrl(s.getOwnerPhotoUrl());
        return dto;
    }
}

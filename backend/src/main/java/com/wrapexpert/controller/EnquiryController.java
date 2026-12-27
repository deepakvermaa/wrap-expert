package com.wrapexpert.controller;

import com.wrapexpert.dto.EnquiryDto;
import com.wrapexpert.service.EnquiryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {

    private final EnquiryService enquiryService;

    public EnquiryController(EnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    @PostMapping
    public ResponseEntity<EnquiryDto> submitEnquiry(@Valid @RequestBody EnquiryDto dto) {
        EnquiryDto created = enquiryService.createEnquiry(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}

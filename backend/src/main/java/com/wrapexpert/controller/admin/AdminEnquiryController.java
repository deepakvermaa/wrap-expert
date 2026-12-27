package com.wrapexpert.controller.admin;

import com.wrapexpert.dto.EnquiryDto;
import com.wrapexpert.service.EnquiryService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/enquiries")
@PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
public class AdminEnquiryController {

    private final EnquiryService enquiryService;

    public AdminEnquiryController(EnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    @GetMapping
    public ResponseEntity<List<EnquiryDto>> getEnquiries(
            @RequestParam(name = "status", required = false) String status) {
        return ResponseEntity.ok(enquiryService.getAllEnquiries(status));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EnquiryDto> getEnquiryById(@PathVariable("id") Long id) {
        return ResponseEntity.ok(enquiryService.getEnquiryById(id));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<EnquiryDto> updateStatus(
            @PathVariable("id") Long id,
            @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        String notes = payload.get("adminNotes");
        return ResponseEntity.ok(enquiryService.updateStatus(id, status, notes));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEnquiry(@PathVariable("id") Long id) {
        enquiryService.deleteEnquiry(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(enquiryService.getStats());
    }
}

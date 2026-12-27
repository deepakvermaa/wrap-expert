package com.wrapexpert.service;

import com.wrapexpert.dto.EnquiryDto;
import com.wrapexpert.entity.Enquiry;
import com.wrapexpert.repository.EnquiryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional
public class EnquiryService {

    private final EnquiryRepository enquiryRepository;

    public EnquiryService(EnquiryRepository enquiryRepository) {
        this.enquiryRepository = enquiryRepository;
    }

    public EnquiryDto createEnquiry(EnquiryDto dto) {
        Enquiry enquiry = new Enquiry();
        enquiry.setCustomerName(dto.getCustomerName());
        enquiry.setBusinessName(dto.getBusinessName());
        enquiry.setEmail(dto.getEmail());
        enquiry.setPhone(dto.getPhone());
        enquiry.setCityState(dto.getCityState());
        enquiry.setProductName(dto.getProductName());
        enquiry.setVariantName(dto.getVariantName());
        enquiry.setEstimatedQuantity(dto.getEstimatedQuantity());
        enquiry.setMessage(dto.getMessage());
        enquiry.setStatus("NEW");

        return toDto(enquiryRepository.save(enquiry));
    }

    @Transactional(readOnly = true)
    public List<EnquiryDto> getAllEnquiries(String status) {
        List<Enquiry> list;
        if (status != null && !status.trim().isEmpty() && !status.equalsIgnoreCase("ALL")) {
            list = enquiryRepository.findByStatusOrderByCreatedAtDesc(status.toUpperCase());
        } else {
            list = enquiryRepository.findAllByOrderByCreatedAtDesc();
        }
        return list.stream().map(this::toDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public EnquiryDto getEnquiryById(Long id) {
        Enquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enquiry not found with id: " + id));
        return toDto(enquiry);
    }

    public EnquiryDto updateStatus(Long id, String status, String adminNotes) {
        Enquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enquiry not found with id: " + id));

        if (status != null) {
            enquiry.setStatus(status.toUpperCase());
        }
        if (adminNotes != null) {
            enquiry.setAdminNotes(adminNotes);
        }
        return toDto(enquiryRepository.save(enquiry));
    }

    public void deleteEnquiry(Long id) {
        enquiryRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", enquiryRepository.count());
        stats.put("new", enquiryRepository.countByStatus("NEW"));
        stats.put("contacted", enquiryRepository.countByStatus("CONTACTED"));
        stats.put("closed", enquiryRepository.countByStatus("CLOSED"));
        return stats;
    }

    public EnquiryDto toDto(Enquiry e) {
        EnquiryDto dto = new EnquiryDto();
        dto.setId(e.getId());
        dto.setCustomerName(e.getCustomerName());
        dto.setBusinessName(e.getBusinessName());
        dto.setEmail(e.getEmail());
        dto.setPhone(e.getPhone());
        dto.setCityState(e.getCityState());
        dto.setProductName(e.getProductName());
        dto.setVariantName(e.getVariantName());
        dto.setEstimatedQuantity(e.getEstimatedQuantity());
        dto.setMessage(e.getMessage());
        dto.setStatus(e.getStatus());
        dto.setAdminNotes(e.getAdminNotes());
        dto.setCreatedAt(e.getCreatedAt());
        return dto;
    }
}

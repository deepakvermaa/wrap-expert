package com.wrapexpert.dto;

import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

public class EnquiryDto {
    private Long id;

    @NotBlank(message = "Contact name is required")
    private String customerName;

    private String businessName;
    private String email;

    @NotBlank(message = "Phone number is required")
    private String phone;

    private String cityState;
    private String productName;
    private String variantName;
    private String estimatedQuantity;
    private String message;
    private String status = "NEW";
    private String adminNotes;
    private LocalDateTime createdAt;

    public EnquiryDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getBusinessName() { return businessName; }
    public void setBusinessName(String businessName) { this.businessName = businessName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getCityState() { return cityState; }
    public void setCityState(String cityState) { this.cityState = cityState; }

    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }

    public String getVariantName() { return variantName; }
    public void setVariantName(String variantName) { this.variantName = variantName; }

    public String getEstimatedQuantity() { return estimatedQuantity; }
    public void setEstimatedQuantity(String estimatedQuantity) { this.estimatedQuantity = estimatedQuantity; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getAdminNotes() { return adminNotes; }
    public void setAdminNotes(String adminNotes) { this.adminNotes = adminNotes; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}

package com.wrapexpert.dto;

import jakarta.validation.constraints.NotBlank;

public class CompanySettingsDto {
    private Long id;

    @NotBlank(message = "Business name is required")
    private String businessName;

    @NotBlank(message = "Brand name is required")
    private String brandName;

    private String registeredAddress;
    private String email;
    private String phoneNumber;
    private String whatsappNumber;
    private String gstNumber;
    private String workingHours;
    private String aboutSummary;
    private String ownerName;
    private String ownerPhotoUrl;

    public CompanySettingsDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getBusinessName() { return businessName; }
    public void setBusinessName(String businessName) { this.businessName = businessName; }

    public String getBrandName() { return brandName; }
    public void setBrandName(String brandName) { this.brandName = brandName; }

    public String getRegisteredAddress() { return registeredAddress; }
    public void setRegisteredAddress(String registeredAddress) { this.registeredAddress = registeredAddress; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }

    public String getWhatsappNumber() { return whatsappNumber; }
    public void setWhatsappNumber(String whatsappNumber) { this.whatsappNumber = whatsappNumber; }

    public String getGstNumber() { return gstNumber; }
    public void setGstNumber(String gstNumber) { this.gstNumber = gstNumber; }

    public String getWorkingHours() { return workingHours; }
    public void setWorkingHours(String workingHours) { this.workingHours = workingHours; }

    public String getAboutSummary() { return aboutSummary; }
    public void setAboutSummary(String aboutSummary) { this.aboutSummary = aboutSummary; }

    public String getOwnerName() { return ownerName; }
    public void setOwnerName(String ownerName) { this.ownerName = ownerName; }

    public String getOwnerPhotoUrl() { return ownerPhotoUrl; }
    public void setOwnerPhotoUrl(String ownerPhotoUrl) { this.ownerPhotoUrl = ownerPhotoUrl; }
}

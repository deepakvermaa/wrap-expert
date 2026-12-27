package com.wrapexpert.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "company_settings")
public class CompanySettings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String businessName = "VS Expert Manufacturers";

    @Column(nullable = false, length = 100)
    private String brandName = "Wrap Expert";

    @Column(columnDefinition = "TEXT")
    private String registeredAddress = "Gwalior-474006, Madhya Pradesh, India";

    @Column(length = 120)
    private String email = "vsexpertmanufacturers@gmail.com";

    @Column(length = 40)
    private String phoneNumber = "+91 99773 30952";

    @Column(length = 40)
    private String whatsappNumber = "919977330952";

    @Column(length = 50)
    private String gstNumber = "23AABCV1234M1Z2";

    @Column(length = 150)
    private String workingHours = "Monday - Saturday: 9:00 AM - 7:00 PM (IST)";

    @Column(columnDefinition = "TEXT")
    private String aboutSummary = "India's premium manufacturer of food-grade aluminium foils and OGR-coated parchment/butter papers for hotels, restaurants, canteens, and bulk distributors.";

    @Column(length = 120)
    private String ownerName = "Vijay Shankar Verma";

    @Column(length = 300)
    private String ownerPhotoUrl;

    private LocalDateTime updatedAt = LocalDateTime.now();

    public CompanySettings() {}

    @PreUpdate
    public void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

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

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}

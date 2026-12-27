package com.wrapexpert.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "product_variants")
public class ProductVariant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    @JsonIgnoreProperties({"variants", "category", "images", "hibernateLazyInitializer", "handler"})
    private Product product;

    @Column(nullable = false, length = 150)
    private String variantName;

    @Column(unique = true, length = 80)
    private String sku;

    @Column(length = 60)
    private String rollLength;

    @Column(length = 60)
    private String rollWidth;

    @Column(length = 60)
    private String thicknessMicrons;

    @Column(length = 60)
    private String netWeight;

    @Column(length = 60)
    private String grossWeight;

    @Column(precision = 10, scale = 2)
    private BigDecimal mrp;

    @Column(columnDefinition = "TEXT")
    private String bulkPackagingInfo;

    @Column(length = 80)
    private String boxPetiRolls;

    private boolean available = true;

    private Integer displayOrder = 0;

    public ProductVariant() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }

    public String getVariantName() { return variantName; }
    public void setVariantName(String variantName) { this.variantName = variantName; }

    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }

    public String getRollLength() { return rollLength; }
    public void setRollLength(String rollLength) { this.rollLength = rollLength; }

    public String getRollWidth() { return rollWidth; }
    public void setRollWidth(String rollWidth) { this.rollWidth = rollWidth; }

    public String getThicknessMicrons() { return thicknessMicrons; }
    public void setThicknessMicrons(String thicknessMicrons) { this.thicknessMicrons = thicknessMicrons; }

    public String getNetWeight() { return netWeight; }
    public void setNetWeight(String netWeight) { this.netWeight = netWeight; }

    public String getGrossWeight() { return grossWeight; }
    public void setGrossWeight(String grossWeight) { this.grossWeight = grossWeight; }

    public BigDecimal getMrp() { return mrp; }
    public void setMrp(BigDecimal mrp) { this.mrp = mrp; }

    public String getBulkPackagingInfo() { return bulkPackagingInfo; }
    public void setBulkPackagingInfo(String bulkPackagingInfo) { this.bulkPackagingInfo = bulkPackagingInfo; }

    public String getBoxPetiRolls() { return boxPetiRolls; }
    public void setBoxPetiRolls(String boxPetiRolls) { this.boxPetiRolls = boxPetiRolls; }

    public boolean isAvailable() { return available; }
    public void setAvailable(boolean available) { this.available = available; }

    public Integer getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(Integer displayOrder) { this.displayOrder = displayOrder; }
}

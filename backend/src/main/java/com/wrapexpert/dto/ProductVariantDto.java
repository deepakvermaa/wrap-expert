package com.wrapexpert.dto;

import java.math.BigDecimal;

public class ProductVariantDto {
    private Long id;
    private Long productId;
    private String variantName;
    private String sku;
    private String rollLength;
    private String rollWidth;
    private String thicknessMicrons;
    private String netWeight;
    private String grossWeight;
    private BigDecimal mrp;
    private String bulkPackagingInfo;
    private String boxPetiRolls;
    private boolean available = true;
    private Integer displayOrder = 0;

    public ProductVariantDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getProductId() { return productId; }
    public void setProductId(Long productId) { this.productId = productId; }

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

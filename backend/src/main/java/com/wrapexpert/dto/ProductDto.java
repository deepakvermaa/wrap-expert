package com.wrapexpert.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;

public class ProductDto {
    private Long id;

    @NotNull(message = "Category is required")
    private Long categoryId;
    private String categoryName;
    private String categorySlug;

    @NotBlank(message = "Product name is required")
    private String name;

    private String slug;
    private String shortTagline;
    private String description;
    private String materialType;
    private String gradeType;

    private boolean hasMetalCutter = false;
    private boolean foodGrade = true;
    private boolean featured = false;
    private boolean active = true;

    private Integer displayOrder = 0;
    private String primaryImageUrl;

    private List<ProductVariantDto> variants = new ArrayList<>();
    private List<ProductImageDto> images = new ArrayList<>();

    public ProductDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getCategoryId() { return categoryId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }

    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }

    public String getCategorySlug() { return categorySlug; }
    public void setCategorySlug(String categorySlug) { this.categorySlug = categorySlug; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getShortTagline() { return shortTagline; }
    public void setShortTagline(String shortTagline) { this.shortTagline = shortTagline; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getMaterialType() { return materialType; }
    public void setMaterialType(String materialType) { this.materialType = materialType; }

    public String getGradeType() { return gradeType; }
    public void setGradeType(String gradeType) { this.gradeType = gradeType; }

    public boolean isHasMetalCutter() { return hasMetalCutter; }
    public void setHasMetalCutter(boolean hasMetalCutter) { this.hasMetalCutter = hasMetalCutter; }

    public boolean isFoodGrade() { return foodGrade; }
    public void setFoodGrade(boolean foodGrade) { this.foodGrade = foodGrade; }

    public boolean isFeatured() { return featured; }
    public void setFeatured(boolean featured) { this.featured = featured; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public Integer getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(Integer displayOrder) { this.displayOrder = displayOrder; }

    public String getPrimaryImageUrl() { return primaryImageUrl; }
    public void setPrimaryImageUrl(String primaryImageUrl) { this.primaryImageUrl = primaryImageUrl; }

    public List<ProductVariantDto> getVariants() { return variants; }
    public void setVariants(List<ProductVariantDto> variants) { this.variants = variants; }

    public List<ProductImageDto> getImages() { return images; }
    public void setImages(List<ProductImageDto> images) { this.images = images; }
}

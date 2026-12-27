package com.wrapexpert.service;

import com.wrapexpert.dto.ProductDto;
import com.wrapexpert.dto.ProductImageDto;
import com.wrapexpert.dto.ProductVariantDto;
import com.wrapexpert.entity.Category;
import com.wrapexpert.entity.Product;
import com.wrapexpert.entity.ProductImage;
import com.wrapexpert.entity.ProductVariant;
import com.wrapexpert.repository.CategoryRepository;
import com.wrapexpert.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final CategoryService categoryService;

    public ProductService(ProductRepository productRepository,
                          CategoryRepository categoryRepository,
                          CategoryService categoryService) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.categoryService = categoryService;
    }

    @Transactional(readOnly = true)
    public List<ProductDto> getActiveProducts(String categorySlug) {
        List<Product> products;
        if (categorySlug != null && !categorySlug.trim().isEmpty() && !categorySlug.equalsIgnoreCase("all")) {
            products = productRepository.findByCategorySlugActive(categorySlug);
        } else {
            products = productRepository.findByActiveTrueOrderByDisplayOrderAsc();
        }
        return products.stream().map(this::toDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<ProductDto> getFeaturedProducts() {
        return productRepository.findByFeaturedTrueAndActiveTrueOrderByDisplayOrderAsc()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ProductDto getProductBySlug(String slug) {
        Product product = productRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Product not found: " + slug));
        return toDto(product);
    }

    @Transactional(readOnly = true)
    public ProductDto getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        return toDto(product);
    }

    @Transactional(readOnly = true)
    public List<ProductDto> getAllProductsAdmin() {
        return productRepository.findAllByOrderByDisplayOrderAsc()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public ProductDto createProduct(ProductDto dto) {
        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + dto.getCategoryId()));

        String slug = (dto.getSlug() == null || dto.getSlug().trim().isEmpty())
                ? categoryService.generateSlug(dto.getName())
                : categoryService.generateSlug(dto.getSlug());

        Product product = new Product();
        product.setCategory(category);
        product.setName(dto.getName());
        product.setSlug(slug);
        product.setShortTagline(dto.getShortTagline());
        product.setDescription(dto.getDescription());
        product.setMaterialType(dto.getMaterialType());
        product.setGradeType(dto.getGradeType());
        product.setHasMetalCutter(dto.isHasMetalCutter());
        product.setFoodGrade(dto.isFoodGrade());
        product.setFeatured(dto.isFeatured());
        product.setActive(dto.isActive());
        product.setDisplayOrder(dto.getDisplayOrder() != null ? dto.getDisplayOrder() : 0);

        if (dto.getVariants() != null) {
            for (ProductVariantDto vDto : dto.getVariants()) {
                ProductVariant variant = new ProductVariant();
                variant.setVariantName(vDto.getVariantName());
                variant.setSku(vDto.getSku());
                variant.setRollLength(vDto.getRollLength());
                variant.setRollWidth(vDto.getRollWidth());
                variant.setThicknessMicrons(vDto.getThicknessMicrons());
                variant.setNetWeight(vDto.getNetWeight());
                variant.setGrossWeight(vDto.getGrossWeight());
                variant.setMrp(vDto.getMrp());
                variant.setBulkPackagingInfo(vDto.getBulkPackagingInfo());
                variant.setBoxPetiRolls(vDto.getBoxPetiRolls());
                variant.setAvailable(vDto.isAvailable());
                variant.setDisplayOrder(vDto.getDisplayOrder() != null ? vDto.getDisplayOrder() : 0);
                product.addVariant(variant);
            }
        }

        if (dto.getImages() != null) {
            for (ProductImageDto imgDto : dto.getImages()) {
                ProductImage image = new ProductImage(
                        imgDto.getImageUrl(),
                        imgDto.getAltText(),
                        imgDto.isPrimaryImage(),
                        imgDto.getSortOrder() != null ? imgDto.getSortOrder() : 0
                );
                product.addImage(image);
            }
        }

        return toDto(productRepository.save(product));
    }

    public ProductDto updateProduct(Long id, ProductDto dto) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));

        if (dto.getCategoryId() != null && !dto.getCategoryId().equals(product.getCategory().getId())) {
            Category category = categoryRepository.findById(dto.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found: " + dto.getCategoryId()));
            product.setCategory(category);
        }

        product.setName(dto.getName());
        if (dto.getSlug() != null && !dto.getSlug().trim().isEmpty()) {
            product.setSlug(categoryService.generateSlug(dto.getSlug()));
        }
        product.setShortTagline(dto.getShortTagline());
        product.setDescription(dto.getDescription());
        product.setMaterialType(dto.getMaterialType());
        product.setGradeType(dto.getGradeType());
        product.setHasMetalCutter(dto.isHasMetalCutter());
        product.setFoodGrade(dto.isFoodGrade());
        product.setFeatured(dto.isFeatured());
        product.setActive(dto.isActive());
        if (dto.getDisplayOrder() != null) {
            product.setDisplayOrder(dto.getDisplayOrder());
        }

        // Update variants in-place to avoid deleting and re-inserting unique SKUs
        if (dto.getVariants() != null) {
            List<ProductVariant> existingVariants = new ArrayList<>(product.getVariants());
            List<ProductVariant> toRemove = new ArrayList<>();

            for (ProductVariant existing : existingVariants) {
                boolean foundInDto = dto.getVariants().stream().anyMatch(v -> 
                    (v.getId() != null && v.getId().equals(existing.getId())) ||
                    (v.getSku() != null && !v.getSku().isBlank() && v.getSku().equalsIgnoreCase(existing.getSku()))
                );
                if (!foundInDto) {
                    toRemove.add(existing);
                }
            }
            toRemove.forEach(product::removeVariant);

            for (ProductVariantDto vDto : dto.getVariants()) {
                ProductVariant variant = product.getVariants().stream().filter(v -> 
                    (vDto.getId() != null && vDto.getId().equals(v.getId())) ||
                    (vDto.getSku() != null && !vDto.getSku().isBlank() && vDto.getSku().equalsIgnoreCase(v.getSku()))
                ).findFirst().orElse(null);

                if (variant != null) {
                    variant.setVariantName(vDto.getVariantName());
                    variant.setSku(vDto.getSku());
                    variant.setRollLength(vDto.getRollLength());
                    variant.setRollWidth(vDto.getRollWidth());
                    variant.setThicknessMicrons(vDto.getThicknessMicrons());
                    variant.setNetWeight(vDto.getNetWeight());
                    variant.setGrossWeight(vDto.getGrossWeight());
                    variant.setMrp(vDto.getMrp());
                    variant.setBulkPackagingInfo(vDto.getBulkPackagingInfo());
                    variant.setBoxPetiRolls(vDto.getBoxPetiRolls());
                    variant.setAvailable(vDto.isAvailable());
                    variant.setDisplayOrder(vDto.getDisplayOrder() != null ? vDto.getDisplayOrder() : 0);
                } else {
                    ProductVariant newVar = new ProductVariant();
                    newVar.setVariantName(vDto.getVariantName());
                    newVar.setSku(vDto.getSku());
                    newVar.setRollLength(vDto.getRollLength());
                    newVar.setRollWidth(vDto.getRollWidth());
                    newVar.setThicknessMicrons(vDto.getThicknessMicrons());
                    newVar.setNetWeight(vDto.getNetWeight());
                    newVar.setGrossWeight(vDto.getGrossWeight());
                    newVar.setMrp(vDto.getMrp());
                    newVar.setBulkPackagingInfo(vDto.getBulkPackagingInfo());
                    newVar.setBoxPetiRolls(vDto.getBoxPetiRolls());
                    newVar.setAvailable(vDto.isAvailable());
                    newVar.setDisplayOrder(vDto.getDisplayOrder() != null ? vDto.getDisplayOrder() : 0);
                    product.addVariant(newVar);
                }
            }
        }

        // Update images in-place
        if (dto.getImages() != null) {
            List<ProductImage> existingImages = new ArrayList<>(product.getImages());
            List<ProductImage> toRemove = new ArrayList<>();

            for (ProductImage existing : existingImages) {
                boolean foundInDto = dto.getImages().stream().anyMatch(img -> 
                    (img.getId() != null && img.getId().equals(existing.getId())) ||
                    (img.getImageUrl() != null && img.getImageUrl().equals(existing.getImageUrl()))
                );
                if (!foundInDto) {
                    toRemove.add(existing);
                }
            }
            toRemove.forEach(product::removeImage);

            for (ProductImageDto imgDto : dto.getImages()) {
                ProductImage image = product.getImages().stream().filter(img -> 
                    (imgDto.getId() != null && imgDto.getId().equals(img.getId())) ||
                    (imgDto.getImageUrl() != null && imgDto.getImageUrl().equals(img.getImageUrl()))
                ).findFirst().orElse(null);

                if (image != null) {
                    image.setAltText(imgDto.getAltText());
                    image.setPrimaryImage(imgDto.isPrimaryImage());
                    image.setSortOrder(imgDto.getSortOrder() != null ? imgDto.getSortOrder() : 0);
                } else {
                    ProductImage newImg = new ProductImage(
                            imgDto.getImageUrl(),
                            imgDto.getAltText(),
                            imgDto.isPrimaryImage(),
                            imgDto.getSortOrder() != null ? imgDto.getSortOrder() : 0
                    );
                    product.addImage(newImg);
                }
            }
        }

        return toDto(productRepository.save(product));
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    public ProductDto toDto(Product p) {
        ProductDto dto = new ProductDto();
        dto.setId(p.getId());
        if (p.getCategory() != null) {
            dto.setCategoryId(p.getCategory().getId());
            dto.setCategoryName(p.getCategory().getName());
            dto.setCategorySlug(p.getCategory().getSlug());
        }
        dto.setName(p.getName());
        dto.setSlug(p.getSlug());
        dto.setShortTagline(p.getShortTagline());
        dto.setDescription(p.getDescription());
        dto.setMaterialType(p.getMaterialType());
        dto.setGradeType(p.getGradeType());
        dto.setHasMetalCutter(p.isHasMetalCutter());
        dto.setFoodGrade(p.isFoodGrade());
        dto.setFeatured(p.isFeatured());
        dto.setActive(p.isActive());
        dto.setDisplayOrder(p.getDisplayOrder());

        // Map variants
        List<ProductVariantDto> vList = new ArrayList<>();
        if (p.getVariants() != null) {
            for (ProductVariant v : p.getVariants()) {
                ProductVariantDto vd = new ProductVariantDto();
                vd.setId(v.getId());
                vd.setProductId(p.getId());
                vd.setVariantName(v.getVariantName());
                vd.setSku(v.getSku());
                vd.setRollLength(v.getRollLength());
                vd.setRollWidth(v.getRollWidth());
                vd.setThicknessMicrons(v.getThicknessMicrons());
                vd.setNetWeight(v.getNetWeight());
                vd.setGrossWeight(v.getGrossWeight());
                vd.setMrp(v.getMrp());
                vd.setBulkPackagingInfo(v.getBulkPackagingInfo());
                vd.setBoxPetiRolls(v.getBoxPetiRolls());
                vd.setAvailable(v.isAvailable());
                vd.setDisplayOrder(v.getDisplayOrder());
                vList.add(vd);
            }
        }
        dto.setVariants(vList);

        // Map images (always sorted by sortOrder ASC so drag-and-drop position updates apply immediately)
        List<ProductImageDto> imgList = new ArrayList<>();
        String primaryUrl = null;
        if (p.getImages() != null) {
            List<ProductImage> sortedImages = p.getImages().stream()
                    .sorted(Comparator.comparing(ProductImage::getSortOrder, Comparator.nullsLast(Comparator.naturalOrder())))
                    .collect(Collectors.toList());
            for (ProductImage img : sortedImages) {
                ProductImageDto idt = new ProductImageDto();
                idt.setId(img.getId());
                idt.setProductId(p.getId());
                idt.setImageUrl(img.getImageUrl());
                idt.setAltText(img.getAltText());
                idt.setPrimaryImage(img.isPrimaryImage());
                idt.setSortOrder(img.getSortOrder());
                imgList.add(idt);

                if (img.isPrimaryImage() && primaryUrl == null) {
                    primaryUrl = img.getImageUrl();
                }
            }
            if (primaryUrl == null && !imgList.isEmpty()) {
                primaryUrl = imgList.get(0).getImageUrl();
            }
        }
        dto.setImages(imgList);
        dto.setPrimaryImageUrl(primaryUrl);

        return dto;
    }
}

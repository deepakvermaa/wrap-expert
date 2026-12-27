package com.wrapexpert.service;

import com.wrapexpert.dto.CategoryDto;
import com.wrapexpert.entity.Category;
import com.wrapexpert.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Transactional(readOnly = true)
    public List<CategoryDto> getActiveCategories() {
        return categoryRepository.findByActiveTrueOrderByDisplayOrderAsc()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<CategoryDto> getAllCategories() {
        return categoryRepository.findAllByOrderByDisplayOrderAsc()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public CategoryDto getBySlug(String slug) {
        Category category = categoryRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Category not found: " + slug));
        return toDto(category);
    }

    public CategoryDto createCategory(CategoryDto dto) {
        String slug = (dto.getSlug() == null || dto.getSlug().trim().isEmpty())
                ? generateSlug(dto.getName())
                : generateSlug(dto.getSlug());

        Category category = new Category(
                dto.getName(),
                slug,
                dto.getDescription(),
                dto.getIconClass(),
                dto.getDisplayOrder() != null ? dto.getDisplayOrder() : 0
        );
        category.setActive(dto.isActive());
        return toDto(categoryRepository.save(category));
    }

    public CategoryDto updateCategory(Long id, CategoryDto dto) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));

        category.setName(dto.getName());
        if (dto.getSlug() != null && !dto.getSlug().trim().isEmpty()) {
            category.setSlug(generateSlug(dto.getSlug()));
        }
        category.setDescription(dto.getDescription());
        category.setIconClass(dto.getIconClass());
        category.setActive(dto.isActive());
        if (dto.getDisplayOrder() != null) {
            category.setDisplayOrder(dto.getDisplayOrder());
        }

        return toDto(categoryRepository.save(category));
    }

    public void deleteCategory(Long id) {
        categoryRepository.deleteById(id);
    }

    public CategoryDto toDto(Category category) {
        CategoryDto dto = new CategoryDto();
        dto.setId(category.getId());
        dto.setName(category.getName());
        dto.setSlug(category.getSlug());
        dto.setDescription(category.getDescription());
        dto.setIconClass(category.getIconClass());
        dto.setActive(category.isActive());
        dto.setDisplayOrder(category.getDisplayOrder());
        dto.setProductCount(category.getProducts() != null ? category.getProducts().size() : 0);
        return dto;
    }

    public String generateSlug(String input) {
        if (input == null) return "";
        return input.trim().toLowerCase()
                .replaceAll("[^a-z0-9\\s-]", "")
                .replaceAll("\\s+", "-")
                .replaceAll("-+", "-");
    }
}

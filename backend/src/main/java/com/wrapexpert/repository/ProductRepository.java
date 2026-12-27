package com.wrapexpert.repository;

import com.wrapexpert.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    Optional<Product> findBySlug(String slug);

    List<Product> findByActiveTrueOrderByDisplayOrderAsc();

    @Query("SELECT p FROM Product p WHERE p.category.slug = :categorySlug AND p.active = true ORDER BY p.displayOrder ASC")
    List<Product> findByCategorySlugActive(@Param("categorySlug") String categorySlug);

    List<Product> findByFeaturedTrueAndActiveTrueOrderByDisplayOrderAsc();

    List<Product> findAllByOrderByDisplayOrderAsc();

    boolean existsBySlug(String slug);
}

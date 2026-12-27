package com.wrapexpert;

import com.wrapexpert.entity.Product;
import com.wrapexpert.repository.CategoryRepository;
import com.wrapexpert.repository.ProductRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class WrapExpertApplicationTests {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Test
    void contextLoads() {
        assertNotNull(productRepository);
        assertNotNull(categoryRepository);
    }

    @Test
    void testCatalogSeeding() {
        assertEquals(2, categoryRepository.count(), "Should have 2 categories (Aluminium Foil and Butter Paper)");
        List<Product> products = productRepository.findAll();
        assertEquals(9, products.size(), "Should have all 9 verified products from packaging audit");
    }
}

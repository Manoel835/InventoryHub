package com.stockhub.modules.products.repository;

import com.stockhub.modules.products.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {

    boolean existsBySku(String sku);

    boolean existsByCategoryId(Long categoryId);
}

package com.stockhub.modules.products.mapper;

import com.stockhub.modules.categories.entity.Category;
import com.stockhub.modules.products.dto.ProductRequestDTO;
import com.stockhub.modules.products.dto.ProductResponseDTO;
import com.stockhub.modules.products.entity.Product;
import com.stockhub.modules.suppliers.entity.Supplier;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {

    public Product toEntity(ProductRequestDTO dto, Category category, Supplier supplier) {
        return Product.builder()
                .sku(dto.sku())
                .name(dto.name())
                .description(dto.description())
                .price(dto.price())
                .category(category)
                .supplier(supplier)
                .active(true)
                .build();
    }

    public void updateEntity(Product product, ProductRequestDTO dto, Category category, Supplier supplier) {
        product.setSku(dto.sku());
        product.setName(dto.name());
        product.setDescription(dto.description());
        product.setPrice(dto.price());
        product.setCategory(category);
        product.setSupplier(supplier);
    }

    public ProductResponseDTO toResponseDTO(Product product) {
        return new ProductResponseDTO(
                product.getId(),
                product.getSku(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getCategory().getId(),
                product.getCategory().getName(),
                product.getSupplier().getId(),
                product.getSupplier().getName(),
                product.isActive());
    }
}

package com.stockhub.modules.products.dto;

import java.math.BigDecimal;

public record ProductResponseDTO(
        Long id,
        String sku,
        String name,
        String description,
        BigDecimal price,
        Long categoryId,
        String categoryName,
        Long supplierId,
        String supplierName,
        boolean active
) {
}

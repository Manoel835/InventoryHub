package com.stockhub.modules.inventory.dto;

public record InventoryResponseDTO(
        Long id,
        Long productId,
        String productName,
        int quantity,
        int minQuantity,
        boolean lowStock
) {
}

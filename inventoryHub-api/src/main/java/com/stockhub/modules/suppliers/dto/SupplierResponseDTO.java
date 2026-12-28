package com.stockhub.modules.suppliers.dto;

public record SupplierResponseDTO(
        Long id,
        String name,
        String document,
        String email,
        String phone,
        String address,
        boolean active
) {
}

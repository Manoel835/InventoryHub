package com.stockhub.modules.inventory.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record InventoryRequestDTO(
        @NotNull @Min(0) Integer minQuantity
) {
}

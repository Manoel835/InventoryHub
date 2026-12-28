package com.stockhub.modules.movements.dto;

import com.stockhub.modules.movements.entity.MovementType;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record MovementRequestDTO(
        @NotNull Long productId,
        @NotNull MovementType type,
        @NotNull @Min(1) Integer quantity,
        @Size(max = 255) String reason
) {
}

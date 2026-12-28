package com.stockhub.modules.movements.dto;

import com.stockhub.modules.movements.entity.MovementType;

import java.time.Instant;

public record MovementResponseDTO(
        Long id,
        Long productId,
        String productName,
        MovementType type,
        int quantity,
        String reason,
        String createdByName,
        Instant createdAt
) {
}

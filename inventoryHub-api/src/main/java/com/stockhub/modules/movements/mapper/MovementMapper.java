package com.stockhub.modules.movements.mapper;

import com.stockhub.modules.movements.dto.MovementResponseDTO;
import com.stockhub.modules.movements.entity.StockMovement;
import org.springframework.stereotype.Component;

@Component
public class MovementMapper {

    public MovementResponseDTO toResponseDTO(StockMovement movement) {
        return new MovementResponseDTO(
                movement.getId(),
                movement.getProduct().getId(),
                movement.getProduct().getName(),
                movement.getType(),
                movement.getQuantity(),
                movement.getReason(),
                movement.getCreatedBy() != null ? movement.getCreatedBy().getName() : null,
                movement.getCreatedAt());
    }
}

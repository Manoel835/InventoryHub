package com.stockhub.modules.inventory.mapper;

import com.stockhub.modules.inventory.dto.InventoryResponseDTO;
import com.stockhub.modules.inventory.entity.Inventory;
import org.springframework.stereotype.Component;

@Component
public class InventoryMapper {

    public InventoryResponseDTO toResponseDTO(Inventory inventory) {
        return new InventoryResponseDTO(
                inventory.getId(),
                inventory.getProduct().getId(),
                inventory.getProduct().getName(),
                inventory.getQuantity(),
                inventory.getMinQuantity(),
                inventory.getQuantity() <= inventory.getMinQuantity());
    }
}

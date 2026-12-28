package com.stockhub.modules.inventory.controller;

import com.stockhub.common.response.ApiResponse;
import com.stockhub.modules.inventory.dto.InventoryRequestDTO;
import com.stockhub.modules.inventory.dto.InventoryResponseDTO;
import com.stockhub.modules.inventory.service.InventoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/inventory")
@RequiredArgsConstructor
public class InventoryController {

    private final InventoryService inventoryService;

    @GetMapping
    public ApiResponse<List<InventoryResponseDTO>> findAll() {
        return ApiResponse.success(inventoryService.findAll());
    }

    @GetMapping("/low-stock")
    public ApiResponse<List<InventoryResponseDTO>> findLowStock() {
        return ApiResponse.success(inventoryService.findLowStock());
    }

    @GetMapping("/product/{productId}")
    public ApiResponse<InventoryResponseDTO> findByProductId(@PathVariable Long productId) {
        return ApiResponse.success(inventoryService.findByProductId(productId));
    }

    @PatchMapping("/product/{productId}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ApiResponse<InventoryResponseDTO> updateMinQuantity(@PathVariable Long productId,
                                                                 @Valid @RequestBody InventoryRequestDTO request) {
        return ApiResponse.success(inventoryService.updateMinQuantity(productId, request));
    }
}

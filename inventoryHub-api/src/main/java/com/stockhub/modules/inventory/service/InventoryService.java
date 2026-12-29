package com.stockhub.modules.inventory.service;

import com.stockhub.common.exception.BusinessException;
import com.stockhub.common.exception.ResourceNotFoundException;
import com.stockhub.modules.inventory.dto.InventoryRequestDTO;
import com.stockhub.modules.inventory.dto.InventoryResponseDTO;
import com.stockhub.modules.inventory.entity.Inventory;
import com.stockhub.modules.inventory.mapper.InventoryMapper;
import com.stockhub.modules.inventory.repository.InventoryRepository;
import com.stockhub.modules.products.entity.Product;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class InventoryService {

    private final InventoryRepository inventoryRepository;
    private final InventoryMapper inventoryMapper;

    public List<InventoryResponseDTO> findAll() {
        return inventoryRepository.findAll().stream().map(inventoryMapper::toResponseDTO).toList();
    }

    public InventoryResponseDTO findByProductId(Long productId) {
        return inventoryMapper.toResponseDTO(getOrThrow(productId));
    }

    public List<InventoryResponseDTO> findLowStock() {
        return inventoryRepository.findLowStock().stream().map(inventoryMapper::toResponseDTO).toList();
    }

    @Transactional
    public void createForProduct(Product product) {
        Inventory inventory = Inventory.builder()
                .product(product)
                .quantity(0)
                .minQuantity(0)
                .build();
        inventoryRepository.save(inventory);
    }

    @Transactional
    public void deleteForProduct(Long productId) {
        inventoryRepository.deleteByProductId(productId);
    }

    @Transactional
    public InventoryResponseDTO updateMinQuantity(Long productId, InventoryRequestDTO request) {
        Inventory inventory = getOrThrow(productId);
        inventory.setMinQuantity(request.minQuantity());
        return inventoryMapper.toResponseDTO(inventoryRepository.save(inventory));
    }

    @Transactional
    public void increase(Long productId, int quantity) {
        Inventory inventory = getOrThrow(productId);
        inventory.setQuantity(inventory.getQuantity() + quantity);
        inventoryRepository.save(inventory);
    }

    @Transactional
    public void decrease(Long productId, int quantity) {
        Inventory inventory = getOrThrow(productId);
        if (inventory.getQuantity() < quantity) {
            throw new BusinessException("Insufficient stock for product " + productId);
        }
        inventory.setQuantity(inventory.getQuantity() - quantity);
        inventoryRepository.save(inventory);
    }

    private Inventory getOrThrow(Long productId) {
        return inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Inventory not found for product: " + productId));
    }
}

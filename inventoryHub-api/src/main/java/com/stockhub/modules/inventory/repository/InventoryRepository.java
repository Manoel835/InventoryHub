package com.stockhub.modules.inventory.repository;

import com.stockhub.modules.inventory.entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface InventoryRepository extends JpaRepository<Inventory, Long> {

    Optional<Inventory> findByProductId(Long productId);

    void deleteByProductId(Long productId);

    @Query("select i from Inventory i where i.quantity <= i.minQuantity")
    List<Inventory> findLowStock();
}

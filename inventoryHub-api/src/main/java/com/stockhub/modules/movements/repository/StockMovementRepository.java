package com.stockhub.modules.movements.repository;

import com.stockhub.modules.movements.entity.StockMovement;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.Instant;
import java.util.List;

public interface StockMovementRepository extends JpaRepository<StockMovement, Long> {

    Page<StockMovement> findByProductId(Long productId, Pageable pageable);

    boolean existsByProductId(Long productId);

    List<StockMovement> findByCreatedAtBetween(Instant from, Instant to);
}

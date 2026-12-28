package com.stockhub.modules.reports.service;

import com.stockhub.modules.inventory.dto.InventoryResponseDTO;
import com.stockhub.modules.inventory.service.InventoryService;
import com.stockhub.modules.movements.repository.StockMovementRepository;
import com.stockhub.modules.reports.dto.MovementsSummaryDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReportService {

    private final InventoryService inventoryService;
    private final StockMovementRepository stockMovementRepository;

    public List<InventoryResponseDTO> lowStock() {
        return inventoryService.findLowStock();
    }

    public MovementsSummaryDTO movementsSummary(Instant from, Instant to) {
        var totalsByType = stockMovementRepository.findByCreatedAtBetween(from, to).stream()
                .collect(Collectors.groupingBy(movement -> movement.getType(), Collectors.counting()));
        return new MovementsSummaryDTO(from, to, totalsByType);
    }
}

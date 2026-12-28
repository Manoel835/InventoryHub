package com.stockhub.modules.reports.dto;

import com.stockhub.modules.movements.entity.MovementType;

import java.time.Instant;
import java.util.Map;

public record MovementsSummaryDTO(
        Instant from,
        Instant to,
        Map<MovementType, Long> totalsByType
) {
}

package com.stockhub.modules.reports.controller;

import com.stockhub.common.response.ApiResponse;
import com.stockhub.modules.inventory.dto.InventoryResponseDTO;
import com.stockhub.modules.reports.dto.MovementsSummaryDTO;
import com.stockhub.modules.reports.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/v1/reports")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/low-stock")
    public ApiResponse<List<InventoryResponseDTO>> lowStock() {
        return ApiResponse.success(reportService.lowStock());
    }

    @GetMapping("/movements-summary")
    public ApiResponse<MovementsSummaryDTO> movementsSummary(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant to) {
        return ApiResponse.success(reportService.movementsSummary(from, to));
    }
}

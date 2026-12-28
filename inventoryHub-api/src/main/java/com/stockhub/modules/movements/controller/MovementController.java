package com.stockhub.modules.movements.controller;

import com.stockhub.common.response.ApiResponse;
import com.stockhub.modules.movements.dto.MovementRequestDTO;
import com.stockhub.modules.movements.dto.MovementResponseDTO;
import com.stockhub.modules.movements.service.MovementService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/movements")
@RequiredArgsConstructor
public class MovementController {

    private final MovementService movementService;

    @GetMapping
    public ApiResponse<Page<MovementResponseDTO>> findAll(Pageable pageable) {
        return ApiResponse.success(movementService.findAll(pageable));
    }

    @GetMapping("/product/{productId}")
    public ApiResponse<Page<MovementResponseDTO>> findByProduct(@PathVariable Long productId, Pageable pageable) {
        return ApiResponse.success(movementService.findByProduct(productId, pageable));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<MovementResponseDTO> register(@Valid @RequestBody MovementRequestDTO request) {
        return ApiResponse.success(movementService.register(request));
    }
}

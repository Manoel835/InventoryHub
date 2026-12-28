package com.stockhub.modules.suppliers.controller;

import com.stockhub.common.response.ApiResponse;
import com.stockhub.modules.suppliers.dto.SupplierRequestDTO;
import com.stockhub.modules.suppliers.dto.SupplierResponseDTO;
import com.stockhub.modules.suppliers.service.SupplierService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/suppliers")
@RequiredArgsConstructor
public class SupplierController {

    private final SupplierService supplierService;

    @GetMapping
    public ApiResponse<List<SupplierResponseDTO>> findAll() {
        return ApiResponse.success(supplierService.findAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<SupplierResponseDTO> findById(@PathVariable Long id) {
        return ApiResponse.success(supplierService.findById(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ApiResponse<SupplierResponseDTO> create(@Valid @RequestBody SupplierRequestDTO request) {
        return ApiResponse.success(supplierService.create(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ApiResponse<SupplierResponseDTO> update(@PathVariable Long id, @Valid @RequestBody SupplierRequestDTO request) {
        return ApiResponse.success(supplierService.update(id, request));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public void delete(@PathVariable Long id) {
        supplierService.delete(id);
    }
}

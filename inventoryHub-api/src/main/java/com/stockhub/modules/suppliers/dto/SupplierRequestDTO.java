package com.stockhub.modules.suppliers.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record SupplierRequestDTO(
        @NotBlank @Size(max = 160) String name,
        @NotBlank @Size(max = 32) String document,
        @Email @Size(max = 160) String email,
        @Size(max = 32) String phone,
        @Size(max = 255) String address
) {
}

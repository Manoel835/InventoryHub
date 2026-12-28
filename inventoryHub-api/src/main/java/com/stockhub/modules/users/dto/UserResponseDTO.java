package com.stockhub.modules.users.dto;

import com.stockhub.modules.users.entity.Role;

import java.time.Instant;

public record UserResponseDTO(
        Long id,
        String name,
        String email,
        Role role,
        boolean active,
        Instant createdAt
) {
}

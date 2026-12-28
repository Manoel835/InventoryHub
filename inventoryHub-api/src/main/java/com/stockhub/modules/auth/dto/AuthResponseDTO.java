package com.stockhub.modules.auth.dto;

public record AuthResponseDTO(String accessToken, String tokenType) {

    public static AuthResponseDTO bearer(String token) {
        return new AuthResponseDTO(token, "Bearer");
    }
}

package com.stockhub.modules.auth.controller;

import com.stockhub.common.response.ApiResponse;
import com.stockhub.modules.auth.dto.AuthResponseDTO;
import com.stockhub.modules.auth.dto.LoginRequestDTO;
import com.stockhub.modules.auth.dto.RegisterRequestDTO;
import com.stockhub.modules.auth.service.AuthService;
import com.stockhub.modules.users.dto.UserResponseDTO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<AuthResponseDTO> register(@Valid @RequestBody RegisterRequestDTO request) {
        return ApiResponse.success(authService.register(request));
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponseDTO> login(@Valid @RequestBody LoginRequestDTO request) {
        return ApiResponse.success(authService.login(request));
    }

    @GetMapping("/me")
    public ApiResponse<UserResponseDTO> me() {
        return ApiResponse.success(authService.me());
    }
}

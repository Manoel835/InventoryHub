package com.stockhub.modules.auth.service;

import com.stockhub.modules.auth.dto.AuthResponseDTO;
import com.stockhub.modules.auth.dto.LoginRequestDTO;
import com.stockhub.modules.auth.dto.RegisterRequestDTO;
import com.stockhub.modules.users.dto.UserRequestDTO;
import com.stockhub.modules.users.dto.UserResponseDTO;
import com.stockhub.modules.users.entity.Role;
import com.stockhub.modules.users.entity.User;
import com.stockhub.modules.users.mapper.UserMapper;
import com.stockhub.modules.users.service.UserService;
import com.stockhub.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserService userService;
    private final UserMapper userMapper;
    private final JwtService jwtService;
    private final CurrentUserService currentUserService;

    public AuthResponseDTO register(RegisterRequestDTO request) {
        userService.create(new UserRequestDTO(request.name(), request.email(), request.password(), Role.STAFF));
        User user = userService.findEntityByEmail(request.email());
        return AuthResponseDTO.bearer(jwtService.generateToken(user));
    }

    public AuthResponseDTO login(LoginRequestDTO request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password()));
        User user = userService.findEntityByEmail(request.email());
        return AuthResponseDTO.bearer(jwtService.generateToken(user));
    }

    public UserResponseDTO me() {
        return userMapper.toResponseDTO(currentUserService.getCurrentUser());
    }
}

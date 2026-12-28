package com.stockhub.modules.users.mapper;

import com.stockhub.modules.users.dto.UserRequestDTO;
import com.stockhub.modules.users.dto.UserResponseDTO;
import com.stockhub.modules.users.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public User toEntity(UserRequestDTO dto, String encodedPassword) {
        return User.builder()
                .name(dto.name())
                .email(dto.email())
                .password(encodedPassword)
                .role(dto.role())
                .active(true)
                .build();
    }

    public void updateEntity(User user, UserRequestDTO dto, String encodedPassword) {
        user.setName(dto.name());
        user.setEmail(dto.email());
        user.setRole(dto.role());
        if (encodedPassword != null) {
            user.setPassword(encodedPassword);
        }
    }

    public UserResponseDTO toResponseDTO(User user) {
        return new UserResponseDTO(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.isActive(),
                user.getCreatedAt());
    }
}

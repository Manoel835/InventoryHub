package com.stockhub.modules.users.service;

import com.stockhub.common.exception.BusinessException;
import com.stockhub.common.exception.ResourceNotFoundException;
import com.stockhub.modules.users.dto.UserRequestDTO;
import com.stockhub.modules.users.dto.UserResponseDTO;
import com.stockhub.modules.users.entity.User;
import com.stockhub.modules.users.mapper.UserMapper;
import com.stockhub.modules.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    public List<UserResponseDTO> findAll() {
        return userRepository.findAll().stream().map(userMapper::toResponseDTO).toList();
    }

    public UserResponseDTO findById(Long id) {
        return userMapper.toResponseDTO(getOrThrow(id));
    }

    public User findEntityByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + email));
    }

    @Transactional
    public UserResponseDTO create(UserRequestDTO request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new BusinessException("Email already registered: " + request.email());
        }
        User user = userMapper.toEntity(request, passwordEncoder.encode(request.password()));
        return userMapper.toResponseDTO(userRepository.save(user));
    }

    @Transactional
    public UserResponseDTO update(Long id, UserRequestDTO request) {
        User user = getOrThrow(id);
        String encodedPassword = passwordEncoder.encode(request.password());
        userMapper.updateEntity(user, request, encodedPassword);
        return userMapper.toResponseDTO(userRepository.save(user));
    }

    @Transactional
    public void delete(Long id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("User not found: " + id);
        }
        userRepository.deleteById(id);
    }

    private User getOrThrow(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + id));
    }
}

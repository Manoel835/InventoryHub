package com.stockhub.modules.auth.service;

import com.stockhub.modules.users.entity.User;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

/**
 * Resolves the authenticated user from the security context. Centralizes
 * "who is making this request" so modules don't each read SecurityContextHolder.
 */
@Service
public class CurrentUserService {

    public User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof User user)) {
            throw new UsernameNotFoundException("No authenticated user in the current context");
        }
        return user;
    }
}

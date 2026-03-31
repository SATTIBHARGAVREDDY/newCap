package com.edutech.services;

import com.edutech.entities.User;
import com.edutech.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

public User registerUser(User user) {

    if (userRepository.findByUsername(user.getUsername()).isPresent()) {
        throw new RuntimeException("Username already exists! Try another username.");
    }

    user.setPassword(passwordEncoder.encode(user.getPassword()));

    return userRepository.save(user);
}
    // ----------- LOGIN ------------
    public User loginUser(String username, String rawPassword) {

        User user = userRepository.findByUsername(username).orElse(null);

        if (user == null) return null;

        // Validate encrypted password
        if (!passwordEncoder.matches(rawPassword, user.getPassword())) {
            return null;
        }

        return user;
    }
}
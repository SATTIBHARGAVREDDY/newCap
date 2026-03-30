package com.edutech.controllers;

import com.edutech.entities.User;
import com.edutech.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class RegisterAndLoginController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<User> registerUser(@RequestBody User user) {
        return new ResponseEntity<>(userRepository.save(user), HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {

        User user = userRepository
                .findByUsernameAndPassword(
                        loginRequest.getUsername(),
                        loginRequest.getPassword()
                        // loginRequest.getRole()
                )
                .orElse(null);

        if (user == null) {
            return new ResponseEntity<>(
                    "Invalid username, password, or role",
                    HttpStatus.UNAUTHORIZED
            );
        }

        return ResponseEntity.ok(user);
    }
}
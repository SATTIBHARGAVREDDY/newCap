package com.edutech.controllers;

import com.edutech.entities.User;
import com.edutech.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class RegisterAndLoginController {

    @Autowired
    private UserService userService;

 @PostMapping("/register")
public ResponseEntity<?> registerUser(@RequestBody User user) {
    try {
        User savedUser = userService.registerUser(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);

    } catch (RuntimeException ex) {

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", ex.getMessage()));
    }
}
    // ------------------ LOGIN ------------------
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {

        User loggedInUser = userService.loginUser(
                loginRequest.getUsername(),
                loginRequest.getPassword()
        );

        if (loggedInUser == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Invalid username or password"));
        }

        return ResponseEntity.ok(loggedInUser);
    }
}
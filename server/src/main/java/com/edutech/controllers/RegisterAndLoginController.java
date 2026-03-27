package com.edutech.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.edutech.entities.User;
import com.edutech.repositories.UserRepository;
import com.edutech.dto.LoginResponse;
@RestController
@RequestMapping("/api/user")
public class RegisterAndLoginController {

    @Autowired
    private UserRepository userRepository;

@PostMapping("/register")
public ResponseEntity<User> registerUser(@RequestBody User user) {
    return new ResponseEntity<>(userRepository.save(user), HttpStatus.CREATED);
}

@PostMapping("/login")
public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {

    User user = userRepository.findByUsername(loginRequest.getUsername())
            .orElse(null);

    if (user == null) {
        return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
    }

    if (!user.getPassword().equals(loginRequest.getPassword())) {
        return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
    }

    // ✅ SUCCESS → RETURN TOKEN
    return ResponseEntity.ok(new LoginResponse("dummy-token"));
}
}
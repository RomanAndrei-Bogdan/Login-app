package com.research.backend.controller;

import com.research.backend.model.User;
import com.research.backend.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        try {
            User newUser = authService.register(username, password);
            return ResponseEntity.ok("User created succesfully: " + newUser.getUsername());
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        Optional<User> userOpt = authService.login(username, password);

        if (userOpt.isPresent()) {
            return ResponseEntity.ok("Login succesfull! Welcome, " + userOpt.get().getUsername());
        } else {
            return ResponseEntity.status(401).body("Wrong name or password!");
        }
    }
}
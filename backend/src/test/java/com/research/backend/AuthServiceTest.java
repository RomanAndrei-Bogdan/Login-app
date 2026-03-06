package com.research.backend;

import com.research.backend.model.User;
import com.research.backend.repository.UserRepository;
import com.research.backend.service.AuthService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest
class AuthServiceTest {

    @Autowired
    private AuthService authService;

    @MockitoBean
    private UserRepository userRepository;

    @MockitoBean
    private PasswordEncoder passwordEncoder;


    @Test
    void shouldRegisterUser_Success() {
        when(userRepository.findByUsername("newUser")).thenReturn(Optional.empty()); // Nu exista deja
        when(passwordEncoder.encode(any())).thenReturn("hashedPass");
        when(userRepository.save(any(User.class))).thenReturn(new User());

        assertDoesNotThrow(() -> {
            authService.register("newUser", "StrongP@ss1");
        });
    }

    @Test
    void shouldThrowError_WhenUserAlreadyExists() {
        User existingUser = new User();
        existingUser.setUsername("existingUser");
        when(userRepository.findByUsername("existingUser")).thenReturn(Optional.of(existingUser));

        Exception exception = assertThrows(RuntimeException.class, () -> {
            authService.register("existingUser", "StrongP@ss1");
        });

        assertTrue(exception.getMessage().contains("already in use"));
    }


    @Test
    void shouldLogin_Success() {
        // 1. Pregatim userul din baza de date
        User dbUser = new User();
        dbUser.setUsername("validUser");
        dbUser.setPassword("hashedPass"); // Parola din DB e criptata
        when(userRepository.findByUsername("validUser")).thenReturn(Optional.of(dbUser));
        when(passwordEncoder.matches("StrongP@ss1", "hashedPass")).thenReturn(true); // Parola se potriveste
        Optional<User> result = authService.login("validUser", "StrongP@ss1");
        assertTrue(result.isPresent(), "Login-ul trebuia sa reuseasca!");
        assertEquals("validUser", result.get().getUsername());
    }

    @Test
    void shouldLogin_Fail_WrongPassword() {
        User dbUser = new User();
        dbUser.setUsername("validUser");
        dbUser.setPassword("hashedPass");

        when(userRepository.findByUsername("validUser")).thenReturn(Optional.of(dbUser));
        when(passwordEncoder.matches("WrongPass", "hashedPass")).thenReturn(false);

        Optional<User> result = authService.login("validUser", "WrongPass");

        assertTrue(result.isEmpty(), "Login-ul trebuia sa esueze!");
    }

    @Test
    void shouldLogin_Fail_UserNotFound() {
        when(userRepository.findByUsername("ghost")).thenReturn(Optional.empty());

        Optional<User> result = authService.login("ghost", "AnyPass");

        assertTrue(result.isEmpty());
    }
}
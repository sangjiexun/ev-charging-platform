package com.ev.auth;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;

@SpringBootApplication
@RestController
public class AuthApplication {
    public static void main(String[] args) {
        SpringApplication.run(AuthApplication.class, args);
    }

    @PostMapping("/login")
    public Map<String, String> login() {
        Map<String, String> result = new HashMap<>();
        result.put("token", "mock-jwt-token-12345");
        result.put("message", "Login Successful");
        return result;
    }
}

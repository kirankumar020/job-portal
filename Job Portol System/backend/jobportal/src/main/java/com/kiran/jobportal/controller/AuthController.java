package com.kiran.jobportal.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")   // Allows frontend to connect
public class AuthController {

    // Home API
    @GetMapping("/")
    public String home() {
        return "Job Portal Backend is Running!";
    }

    // Register API
    @PostMapping("/register")
    public String register() {
        return "User Registered Successfully!";
    }

    // Login API
    @PostMapping("/login")
    public String login() {
        return "User Login Successful!";
    }
}
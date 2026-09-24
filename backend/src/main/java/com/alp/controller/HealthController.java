package com.alp.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Basic health endpoint for service availability checks.
 */
@RestController
public class HealthController {

    @GetMapping("/health")
    public String health() {
        return "Adaptive Learning Platform backend is running";
    }
}

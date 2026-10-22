package com.alp.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Basic health endpoint for service availability checks.
 */
@RestController
public class HealthController {

    @GetMapping({"/", "/health"})
    public Map<String, Object> health() {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", "UP");
        response.put("service", "Adaptive Learning Platform REST API Backend");
        response.put("frontendApplication", "http://localhost:3000");
        response.put("deepLearningDocs", "http://127.0.0.1:8000/docs");
        response.put("message", "Backend is online and serving authenticated requests.");
        return response;
    }
}

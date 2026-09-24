package com.alp.controller;

import com.alp.dto.ApiResponse;
import com.alp.service.AnalyticsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Analytics controller for overview and student-level summaries.
 */
@RestController
@RequestMapping("/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/overview")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getSystemOverview() {
        return ResponseEntity.ok(ApiResponse.success("System overview fetched successfully",
                analyticsService.getSystemOverview()));
    }

    @GetMapping("/students/{studentId}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStudentPerformance(@PathVariable Long studentId) {
        return ResponseEntity.ok(ApiResponse.success("Student performance analytics fetched successfully",
                analyticsService.getStudentPerformance(studentId)));
    }
}

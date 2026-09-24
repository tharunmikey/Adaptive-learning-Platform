package com.alp.controller;

import com.alp.dto.ApiResponse;
import com.alp.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Dashboard endpoints for student analytics.
 */
@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/students/{studentId}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStudentDashboard(@PathVariable Long studentId) {
        return ResponseEntity.ok(ApiResponse.success("Dashboard summary fetched successfully",
                dashboardService.getStudentDashboardSummary(studentId)));
    }
}

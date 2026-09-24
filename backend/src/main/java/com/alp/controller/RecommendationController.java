package com.alp.controller;

import com.alp.dto.ApiResponse;
import com.alp.model.Recommendation;
import com.alp.service.RecommendationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Recommendation controller exposing learning suggestions for students.
 */
@RestController
@RequestMapping("/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<ApiResponse<List<Recommendation>>> getRecommendationsForStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(ApiResponse.success("Recommendations fetched successfully",
                recommendationService.getRecommendationsForStudent(studentId)));
    }

    @PostMapping("/student/{studentId}")
    public ResponseEntity<ApiResponse<Recommendation>> createRecommendation(@PathVariable Long studentId,
                                                                           @RequestBody Recommendation recommendation) {
        return ResponseEntity.ok(ApiResponse.success("Recommendation created successfully",
                recommendationService.createRecommendation(studentId, recommendation)));
    }
}

package com.alp.controller;

import com.alp.dto.ApiResponse;
import com.alp.model.Assessment;
import com.alp.model.AssessmentResult;
import com.alp.service.AssessmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * Assessment and result endpoints.
 */
@RestController
@RequestMapping("/assessments")
public class AssessmentController {

    private final AssessmentService assessmentService;

    public AssessmentController(AssessmentService assessmentService) {
        this.assessmentService = assessmentService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Assessment>>> getAllAssessments() {
        return ResponseEntity.ok(ApiResponse.success("Assessments fetched successfully",
                assessmentService.getAllAssessments()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Assessment>> getAssessmentById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Assessment fetched successfully",
                assessmentService.getAssessmentById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Assessment>> createAssessment(@Valid @RequestBody Assessment assessment) {
        return ResponseEntity.ok(ApiResponse.success("Assessment created successfully",
                assessmentService.saveAssessment(assessment)));
    }

    @GetMapping("/student/{studentId}/results")
    public ResponseEntity<ApiResponse<List<AssessmentResult>>> getStudentResults(@PathVariable Long studentId) {
        return ResponseEntity.ok(ApiResponse.success("Assessment results fetched successfully",
                assessmentService.getResultsForStudent(studentId)));
    }

    @PostMapping("/{assessmentId}/student/{studentId}/results")
    public ResponseEntity<ApiResponse<AssessmentResult>> recordResult(@PathVariable Long assessmentId,
                                                                       @PathVariable Long studentId,
                                                                       @Valid @RequestBody AssessmentResult result) {
        return ResponseEntity.ok(ApiResponse.success("Assessment result recorded successfully",
                assessmentService.recordResult(studentId, assessmentId, result)));
    }
}

package com.alp.controller;

import com.alp.dto.ApiResponse;
import com.alp.model.LearningGap;
import com.alp.repository.LearningGapRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/learning-gaps")
public class LearningGapController {

    private final LearningGapRepository learningGapRepository;

    public LearningGapController(LearningGapRepository learningGapRepository) {
        this.learningGapRepository = learningGapRepository;
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<ApiResponse<List<LearningGap>>> getGapsForStudent(@PathVariable Long studentId) {
        List<LearningGap> gaps = learningGapRepository.findByStudentId(studentId);
        return ResponseEntity.ok(ApiResponse.success("Learning gaps retrieved successfully", gaps));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<LearningGap>> createGap(@RequestBody LearningGap gap) {
        LearningGap saved = learningGapRepository.save(gap);
        return ResponseEntity.ok(ApiResponse.success("Learning gap recorded successfully", saved));
    }

    @PutMapping("/{id}/resolve")
    public ResponseEntity<ApiResponse<LearningGap>> resolveGap(@PathVariable Long id) {
        LearningGap gap = learningGapRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Gap not found with id: " + id));
        gap.setStatus("RESOLVED");
        return ResponseEntity.ok(ApiResponse.success("Learning gap resolved", learningGapRepository.save(gap)));
    }
}

package com.alp.service;

import com.alp.exception.ResourceNotFoundException;
import com.alp.model.Recommendation;
import com.alp.model.Student;
import com.alp.repository.RecommendationRepository;
import com.alp.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Recommendation business service.
 */
@Service
public class RecommendationService {

    private final RecommendationRepository recommendationRepository;
    private final StudentRepository studentRepository;

    public RecommendationService(RecommendationRepository recommendationRepository, StudentRepository studentRepository) {
        this.recommendationRepository = recommendationRepository;
        this.studentRepository = studentRepository;
    }

    public List<Recommendation> getRecommendationsForStudent(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + studentId));
        return recommendationRepository.findByStudentId(student.getId());
    }

    public Recommendation createRecommendation(Long studentId, Recommendation recommendation) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + studentId));
        recommendation.setStudent(student);
        return recommendationRepository.save(recommendation);
    }
}

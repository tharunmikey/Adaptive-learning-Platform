package com.alp.repository;

import com.alp.model.PerformancePrediction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * PerformancePrediction Repository - Data access for PerformancePrediction entities
 * 
 * Provides database operations for PerformancePrediction entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface PerformancePredictionRepository extends JpaRepository<PerformancePrediction, Long> {

    /**
     * Find predictions for a student
     * 
     * @param studentId Student ID
     * @return List of student's predictions
     */
    List<PerformancePrediction> findByStudentId(Long studentId);

    /**
     * Find latest prediction for student
     * 
     * @param studentId Student ID
     * @return Optional containing latest prediction
     */
    @Query(value = "SELECT * FROM performance_predictions WHERE student_id = :studentId ORDER BY prediction_date DESC LIMIT 1", nativeQuery = true)
    Optional<PerformancePrediction> findLatestPredictionForStudent(@Param("studentId") Long studentId);

    /**
     * Find high-risk students
     * 
     * @return List of predictions for high-risk students
     */
    List<PerformancePrediction> findByRiskLevel(String riskLevel);

    /**
     * Find predictions by course
     * 
     * @param courseId Course ID
     * @return List of predictions for course
     */
    List<PerformancePrediction> findByCourseId(Long courseId);

    /**
     * Find predictions likely to fail
     * 
     * @return List of predictions for students likely to fail
     */
    @Query("SELECT pp FROM PerformancePrediction pp WHERE pp.likelyToPass = false")
    List<PerformancePrediction> findFailureRiskPredictions();

    /**
     * Find predictions by confidence range
     * 
     * @param minConfidence Minimum confidence
     * @param maxConfidence Maximum confidence
     * @return List of predictions in confidence range
     */
    @Query("SELECT pp FROM PerformancePrediction pp WHERE pp.confidenceScore BETWEEN :minConfidence AND :maxConfidence")
    List<PerformancePrediction> findByConfidenceRange(@Param("minConfidence") Double minConfidence, @Param("maxConfidence") Double maxConfidence);

    /**
     * Find recent predictions
     * 
     * @param startDate Start date
     * @return List of recent predictions
     */
    @Query("SELECT pp FROM PerformancePrediction pp WHERE pp.predictionDate >= :startDate ORDER BY pp.predictionDate DESC")
    List<PerformancePrediction> findRecentPredictions(@Param("startDate") LocalDateTime startDate);

    /**
     * Find predictions by model version
     * 
     * @param modelVersion Model version
     * @return List of predictions for model version
     */
    List<PerformancePrediction> findByModelVersion(String modelVersion);

    /**
     * Get average prediction score
     * 
     * @param studentId Student ID
     * @return Average predicted score
     */
    @Query("SELECT AVG(pp.predictedScore) FROM PerformancePrediction pp WHERE pp.student.id = :studentId")
    Double getAveragePredictedScore(@Param("studentId") Long studentId);

    /**
     * Count high-risk predictions
     * 
     * @return Count of high-risk predictions
     */
    @Query("SELECT COUNT(pp) FROM PerformancePrediction pp WHERE pp.riskLevel = 'HIGH'")
    long countHighRiskPredictions();
}

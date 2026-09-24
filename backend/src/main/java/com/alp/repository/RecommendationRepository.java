package com.alp.repository;

import com.alp.model.Recommendation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Recommendation Repository - Data access for Recommendation entities
 * 
 * Provides database operations for Recommendation entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {

    /**
     * Find recommendations for a student
     * 
     * @param studentId Student ID
     * @return List of student's recommendations
     */
    List<Recommendation> findByStudentId(Long studentId);

    /**
     * Find active recommendations for student
     * 
     * @param studentId Student ID
     * @return List of active recommendations
     */
    @Query("SELECT r FROM Recommendation r WHERE r.student.id = :studentId AND r.status = 'ACTIVE'")
    List<Recommendation> findActiveRecommendations(@Param("studentId") Long studentId);

    /**
     * Find high-priority recommendations for student
     * 
     * @param studentId Student ID
     * @return List of high-priority recommendations
     */
    @Query("SELECT r FROM Recommendation r WHERE r.student.id = :studentId AND r.priority <= 1 ORDER BY r.priority ASC")
    List<Recommendation> findHighPriorityRecommendations(@Param("studentId") Long studentId);

    /**
     * Find recommendations by type
     * 
     * @param recommendationType Recommendation type
     * @return List of recommendations of type
     */
    List<Recommendation> findByRecommendationType(String recommendationType);

    /**
     * Find recommendations by category
     * 
     * @param category Recommendation category
     * @return List of recommendations in category
     */
    List<Recommendation> findByCategory(String category);

    /**
     * Find recommendations with action taken
     * 
     * @param studentId Student ID
     * @return List of acted-upon recommendations
     */
    @Query("SELECT r FROM Recommendation r WHERE r.student.id = :studentId AND r.actionTaken = true")
    List<Recommendation> findActedRecommendations(@Param("studentId") Long studentId);

    /**
     * Find pending recommendations
     * 
     * @param studentId Student ID
     * @return List of pending recommendations
     */
    @Query("SELECT r FROM Recommendation r WHERE r.student.id = :studentId AND r.actionTaken = false")
    List<Recommendation> findPendingRecommendations(@Param("studentId") Long studentId);

    /**
     * Find recommendations by confidence
     * 
     * @param minConfidence Minimum confidence
     * @param pageable Pagination info
     * @return Page of high-confidence recommendations
     */
    @Query("SELECT r FROM Recommendation r WHERE r.confidence >= :minConfidence")
    Page<Recommendation> findHighConfidenceRecommendations(@Param("minConfidence") Double minConfidence, Pageable pageable);

    /**
     * Get recommendation count for student
     * 
     * @param studentId Student ID
     * @return Count of recommendations
     */
    long countByStudentId(Long studentId);

    /**
     * Find all high-priority recommendations
     * 
     * @param maxPriority Maximum priority level
     * @return List of high-priority recommendations
     */
    List<Recommendation> findByPriorityLessThanEqual(Integer maxPriority);
}

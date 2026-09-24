package com.alp.repository;

import com.alp.model.LearningActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * LearningActivity Repository - Data access for LearningActivity entities
 * 
 * Provides database operations for LearningActivity entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface LearningActivityRepository extends JpaRepository<LearningActivity, Long> {

    /**
     * Find learning activities for a student
     * 
     * @param studentId Student ID
     * @return List of student's activities
     */
    List<LearningActivity> findByStudentId(Long studentId);

    /**
     * Find activities for student-course
     * 
     * @param studentId Student ID
     * @param courseId Course ID
     * @return List of activities
     */
    @Query("SELECT la FROM LearningActivity la WHERE la.student.id = :studentId AND la.course.id = :courseId")
    List<LearningActivity> findByStudentAndCourse(@Param("studentId") Long studentId, @Param("courseId") Long courseId);

    /**
     * Find activities by type
     * 
     * @param activityType Activity type
     * @return List of activities of type
     */
    List<LearningActivity> findByActivityType(String activityType);

    /**
     * Find submitted activities
     * 
     * @param studentId Student ID
     * @return List of submitted activities
     */
    @Query("SELECT la FROM LearningActivity la WHERE la.student.id = :studentId AND (la.status = 'SUBMITTED' OR la.status = 'GRADED')")
    List<LearningActivity> findSubmittedActivities(@Param("studentId") Long studentId);

    /**
     * Find pending activities
     * 
     * @param studentId Student ID
     * @return List of pending activities
     */
    @Query("SELECT la FROM LearningActivity la WHERE la.student.id = :studentId AND la.status = 'IN_PROGRESS'")
    List<LearningActivity> findPendingActivities(@Param("studentId") Long studentId);

    /**
     * Find activities by date range
     * 
     * @param studentId Student ID
     * @param startDate Start date
     * @param endDate End date
     * @return List of activities in date range
     */
    @Query("SELECT la FROM LearningActivity la WHERE la.student.id = :studentId AND la.activityDate BETWEEN :startDate AND :endDate")
    List<LearningActivity> findByDateRange(@Param("studentId") Long studentId, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    /**
     * Get average score for activity type
     * 
     * @param activityType Activity type
     * @return Average score
     */
    @Query("SELECT AVG(la.score) FROM LearningActivity la WHERE la.activityType = :activityType")
    Double getAverageScoreByType(@Param("activityType") String activityType);

    /**
     * Find high-scoring activities
     * 
     * @param studentId Student ID
     * @param minScore Minimum score
     * @return List of high-scoring activities
     */
    @Query("SELECT la FROM LearningActivity la WHERE la.student.id = :studentId AND la.score >= :minScore")
    List<LearningActivity> findHighScoringActivities(@Param("studentId") Long studentId, @Param("minScore") Double minScore);

    /**
     * Count activities by type for student
     * 
     * @param studentId Student ID
     * @param activityType Activity type
     * @return Count of activities
     */
    long countByStudentIdAndActivityType(Long studentId, String activityType);
}

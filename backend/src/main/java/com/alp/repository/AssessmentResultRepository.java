package com.alp.repository;

import com.alp.model.AssessmentResult;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * AssessmentResult Repository - Data access for AssessmentResult entities
 * 
 * Provides database operations for AssessmentResult entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface AssessmentResultRepository extends JpaRepository<AssessmentResult, Long> {

    /**
     * Find results for a student
     * 
     * @param studentId Student ID
     * @return List of student's results
     */
    List<AssessmentResult> findByStudentId(Long studentId);

    /**
     * Find results for an assessment
     * 
     * @param assessmentId Assessment ID
     * @param pageable Pagination info
     * @return Page of assessment results
     */
    Page<AssessmentResult> findByAssessmentId(Long assessmentId, Pageable pageable);

    /**
     * Find result for student and assessment
     * 
     * @param studentId Student ID
     * @param assessmentId Assessment ID
     * @return Optional containing result if exists
     */
    @Query("SELECT ar FROM AssessmentResult ar WHERE ar.student.id = :studentId AND ar.assessment.id = :assessmentId")
    Optional<AssessmentResult> findByStudentAndAssessment(@Param("studentId") Long studentId, @Param("assessmentId") Long assessmentId);

    /**
     * Find passed results
     * 
     * @param studentId Student ID
     * @return List of passed assessments for student
     */
    @Query("SELECT ar FROM AssessmentResult ar WHERE ar.student.id = :studentId AND ar.isPassed = true")
    List<AssessmentResult> findPassedResults(@Param("studentId") Long studentId);

    /**
     * Find failed results
     * 
     * @param studentId Student ID
     * @return List of failed assessments for student
     */
    @Query("SELECT ar FROM AssessmentResult ar WHERE ar.student.id = :studentId AND ar.isPassed = false")
    List<AssessmentResult> findFailedResults(@Param("studentId") Long studentId);

    /**
     * Find results by status
     * 
     * @param resultStatus Result status
     * @return List of results with status
     */
    List<AssessmentResult> findByResultStatus(String resultStatus);

    /**
     * Find results by grade
     * 
     * @param grade Grade letter
     * @return List of results with grade
     */
    List<AssessmentResult> findByGrade(String grade);

    /**
     * Find results by percentage range
     * 
     * @param minPercentage Minimum percentage
     * @param maxPercentage Maximum percentage
     * @return List of results in percentage range
     */
    @Query("SELECT ar FROM AssessmentResult ar WHERE ar.percentage BETWEEN :minPercentage AND :maxPercentage")
    List<AssessmentResult> findByPercentageRange(@Param("minPercentage") Double minPercentage, @Param("maxPercentage") Double maxPercentage);

    /**
     * Get average score for assessment
     * 
     * @param assessmentId Assessment ID
     * @return Average score
     */
    @Query("SELECT AVG(ar.obtainedMarks) FROM AssessmentResult ar WHERE ar.assessment.id = :assessmentId")
    Double getAverageScore(@Param("assessmentId") Long assessmentId);

    /**
     * Get the average score across all assessment results.
     *
     * @return Overall average score
     */
    @Query("SELECT AVG(ar.obtainedMarks) FROM AssessmentResult ar")
    Double getOverallAverageScore();

    /**
     * Count passed results for assessment
     * 
     * @param assessmentId Assessment ID
     * @return Count of passed results
     */
    @Query("SELECT COUNT(ar) FROM AssessmentResult ar WHERE ar.assessment.id = :assessmentId AND ar.isPassed = true")
    long countPassed(@Param("assessmentId") Long assessmentId);
}

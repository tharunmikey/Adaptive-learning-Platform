package com.alp.repository;

import com.alp.model.Assessment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Assessment Repository - Data access for Assessment entities
 * 
 * Provides database operations for Assessment entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface AssessmentRepository extends JpaRepository<Assessment, Long> {

    /**
     * Find assessment by code
     * 
     * @param assessmentCode Assessment code
     * @return Optional containing assessment if found
     */
    Optional<Assessment> findByAssessmentCode(String assessmentCode);

    /**
     * Find assessments by course
     * 
     * @param courseId Course ID
     * @return List of assessments in course
     */
    List<Assessment> findByCourseId(Long courseId);

    /**
     * Find assessments by subject
     * 
     * @param subjectId Subject ID
     * @return List of assessments in subject
     */
    List<Assessment> findBySubjectId(Long subjectId);

    /**
     * Find assessments by teacher
     * 
     * @param teacherId Teacher ID
     * @return List of assessments created by teacher
     */
    @Query("SELECT a FROM Assessment a WHERE a.createdBy_user.id = :teacherId")
    List<Assessment> findByTeacherId(@Param("teacherId") Long teacherId);

    /**
     * Find assessments by status
     * 
     * @param status Assessment status
     * @return List of assessments with status
     */
    List<Assessment> findByStatus(String status);

    /**
     * Find published assessments
     * 
     * @return List of published assessments
     */
    @Query("SELECT a FROM Assessment a WHERE a.status = 'PUBLISHED' AND a.isActive = true")
    List<Assessment> findPublishedAssessments();

    /**
     * Find assessments by date range
     * 
     * @param startDate Start date
     * @param endDate End date
     * @return List of assessments in date range
     */
    @Query("SELECT a FROM Assessment a WHERE a.assessmentDate BETWEEN :startDate AND :endDate")
    List<Assessment> findByDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    /**
     * Find assessments by type
     * 
     * @param assessmentType Assessment type
     * @param pageable Pagination info
     * @return Page of assessments of type
     */
    Page<Assessment> findByAssessmentType(String assessmentType, Pageable pageable);

    /**
     * Count assessments by course
     * 
     * @param courseId Course ID
     * @return Count of assessments
     */
    long countByCourseId(Long courseId);

    /**
     * Find active assessments
     * 
     * @return List of active assessments
     */
    List<Assessment> findByIsActiveTrue();
}

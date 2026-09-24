package com.alp.repository;

import com.alp.model.SubjectPerformance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * SubjectPerformance Repository - Data access for SubjectPerformance entities
 * 
 * Provides database operations for SubjectPerformance entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface SubjectPerformanceRepository extends JpaRepository<SubjectPerformance, Long> {

    /**
     * Find subject performances for a student
     * 
     * @param studentId Student ID
     * @return List of student's subject performances
     */
    List<SubjectPerformance> findByStudentId(Long studentId);

    /**
     * Find subject performance for student-subject
     * 
     * @param studentId Student ID
     * @param subjectId Subject ID
     * @return Optional containing subject performance
     */
    @Query("SELECT sp FROM SubjectPerformance sp WHERE sp.student.id = :studentId AND sp.subject.id = :subjectId")
    Optional<SubjectPerformance> findByStudentAndSubject(@Param("studentId") Long studentId, @Param("subjectId") Long subjectId);

    /**
     * Find weak subjects for student
     * 
     * @param studentId Student ID
     * @return List of weak subjects
     */
    @Query("SELECT sp FROM SubjectPerformance sp WHERE sp.student.id = :studentId AND sp.performanceLevel = 'POOR' ORDER BY sp.averageScore ASC")
    List<SubjectPerformance> findWeakSubjects(@Param("studentId") Long studentId);

    /**
     * Find strong subjects for student
     * 
     * @param studentId Student ID
     * @return List of strong subjects
     */
    @Query("SELECT sp FROM SubjectPerformance sp WHERE sp.student.id = :studentId AND sp.performanceLevel = 'EXCELLENT' ORDER BY sp.averageScore DESC")
    List<SubjectPerformance> findStrongSubjects(@Param("studentId") Long studentId);

    /**
     * Find subjects needing improvement
     * 
     * @param studentId Student ID
     * @return List of subjects needing improvement
     */
    @Query("SELECT sp FROM SubjectPerformance sp WHERE sp.student.id = :studentId AND sp.needsImprovement = true")
    List<SubjectPerformance> findSubjectsNeedingImprovement(@Param("studentId") Long studentId);

    /**
     * Find at-risk subjects
     * 
     * @param studentId Student ID
     * @return List of high-risk subjects
     */
    @Query("SELECT sp FROM SubjectPerformance sp WHERE sp.student.id = :studentId AND sp.riskLevel = 'HIGH'")
    List<SubjectPerformance> findAtRiskSubjects(@Param("studentId") Long studentId);

    /**
     * Get average performance across all students for subject
     * 
     * @param subjectId Subject ID
     * @return Average score
     */
    @Query("SELECT AVG(sp.averageScore) FROM SubjectPerformance sp WHERE sp.subject.id = :subjectId")
    Double getSubjectAveragePerformance(@Param("subjectId") Long subjectId);

    /**
     * Find performances by level
     * 
     * @param performanceLevel Performance level
     * @return List of performances at level
     */
    List<SubjectPerformance> findByPerformanceLevel(String performanceLevel);

    /**
     * Count weak performers for subject
     * 
     * @param subjectId Subject ID
     * @param threshold Score threshold
     * @return Count of weak performers
     */
    @Query("SELECT COUNT(sp) FROM SubjectPerformance sp WHERE sp.subject.id = :subjectId AND sp.averageScore < :threshold")
    long countWeakPerformers(@Param("subjectId") Long subjectId, @Param("threshold") Double threshold);
}

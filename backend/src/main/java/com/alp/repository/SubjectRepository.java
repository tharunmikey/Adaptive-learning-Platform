package com.alp.repository;

import com.alp.model.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Subject Repository - Data access for Subject entities
 * 
 * Provides database operations for Subject entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {

    /**
     * Find subject by code
     * 
     * @param subjectCode Subject code
     * @return Optional containing subject if found
     */
    Optional<Subject> findBySubjectCode(String subjectCode);

    /**
     * Find subjects by course
     * 
     * @param courseId Course ID
     * @return List of subjects in course
     */
    List<Subject> findByCourseId(Long courseId);

    /**
     * Find subjects by semester
     * 
     * @param semester Semester
     * @return List of subjects in semester
     */
    List<Subject> findBySemester(String semester);

    /**
     * Find active subjects
     * 
     * @return List of active subjects
     */
    List<Subject> findByIsActiveTrue();

    /**
     * Search subjects by name or code
     * 
     * @param searchTerm Search term
     * @return List of matching subjects
     */
    @Query("SELECT s FROM Subject s WHERE s.subjectName LIKE %:searchTerm% OR s.subjectCode LIKE %:searchTerm%")
    List<Subject> searchSubjects(@Param("searchTerm") String searchTerm);

    /**
     * Find subjects by credit range
     * 
     * @param minCredits Minimum credits
     * @param maxCredits Maximum credits
     * @return List of subjects in credit range
     */
    List<Subject> findByCreditsGreaterThanEqualAndCreditsLessThanEqual(Integer minCredits, Integer maxCredits);

    /**
     * Get average weightage
     * 
     * @return Average weightage across all subjects
     */
    @Query("SELECT AVG(s.weightage) FROM Subject s")
    Double getAverageWeightage();

    /**
     * Count subjects by course
     * 
     * @param courseId Course ID
     * @return Count of subjects in course
     */
    long countByCourseId(Long courseId);

    /**
     * Find high-credit subjects
     * 
     * @param minCredits Minimum credits
     * @return List of subjects with high credits
     */
    List<Subject> findByCreditsGreaterThanEqual(Integer minCredits);
}

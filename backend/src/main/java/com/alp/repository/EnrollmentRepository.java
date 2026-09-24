package com.alp.repository;

import com.alp.model.Enrollment;
import com.alp.model.Student;
import com.alp.model.Course;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Enrollment Repository - Data access for Enrollment entities
 * 
 * Provides database operations for Enrollment entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    /**
     * Find enrollments for a student
     * 
     * @param studentId Student ID
     * @return List of student's enrollments
     */
    List<Enrollment> findByStudentId(Long studentId);

    /**
     * Find enrollments for a course
     * 
     * @param courseId Course ID
     * @param pageable Pagination info
     * @return Page of course enrollments
     */
    Page<Enrollment> findByCourseId(Long courseId, Pageable pageable);

    /**
     * Find enrollment for student and course
     * 
     * @param student Student
     * @param course Course
     * @return Optional containing enrollment if exists
     */
    Optional<Enrollment> findByStudentAndCourse(Student student, Course course);

    /**
     * Find active enrollments for student
     * 
     * @param studentId Student ID
     * @return List of active enrollments
     */
    @Query("SELECT e FROM Enrollment e WHERE e.student.id = :studentId AND e.enrollmentStatus = 'ACTIVE'")
    List<Enrollment> findActiveEnrollmentsByStudent(@Param("studentId") Long studentId);

    /**
     * Find completed enrollments for student
     * 
     * @param studentId Student ID
     * @return List of completed enrollments
     */
    @Query("SELECT e FROM Enrollment e WHERE e.student.id = :studentId AND e.enrollmentStatus = 'COMPLETED'")
    List<Enrollment> findCompletedEnrollmentsByStudent(@Param("studentId") Long studentId);

    /**
     * Count enrolled students in course
     * 
     * @param courseId Course ID
     * @return Count of enrollments
     */
    long countByCourseId(Long courseId);

    /**
     * Find enrollments by grade
     * 
     * @param grade Grade letter
     * @return List of enrollments with grade
     */
    List<Enrollment> findByGrade(String grade);

    /**
     * Find enrollments by GPA range
     * 
     * @param minGPA Minimum GPA
     * @param maxGPA Maximum GPA
     * @return List of enrollments in GPA range
     */
    @Query("SELECT e FROM Enrollment e WHERE e.courseGPA BETWEEN :minGPA AND :maxGPA")
    List<Enrollment> findByGPARange(@Param("minGPA") Double minGPA, @Param("maxGPA") Double maxGPA);
}

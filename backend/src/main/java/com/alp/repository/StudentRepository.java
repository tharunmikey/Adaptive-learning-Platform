package com.alp.repository;

import com.alp.model.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Student Repository - Data access for Student entities
 * 
 * Provides database operations for Student entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    /**
     * Find student by enrollment number
     * 
     * @param enrollmentNumber Student enrollment number
     * @return Optional containing student if found
     */
    Optional<Student> findByEnrollmentNumber(String enrollmentNumber);

    /**
     * Find student by email
     * 
     * @param email Student email
     * @return Optional containing student if found
     */
    Optional<Student> findByEmail(String email);

    /**
     * Find students by department
     * 
     * @param department Department name
     * @param pageable Pagination info
     * @return Page of students in department
     */
    Page<Student> findByDepartment(String department, Pageable pageable);

    /**
     * Find students by semester
     * 
     * @param semester Semester
     * @return List of students in semester
     */
    List<Student> findBySemester(String semester);

    /**
     * Find students by CGPA range
     * 
     * @param minCGPA Minimum CGPA
     * @param maxCGPA Maximum CGPA
     * @return List of students in CGPA range
     */
    @Query("SELECT s FROM Student s WHERE s.currentCGPA BETWEEN :minCGPA AND :maxCGPA")
    List<Student> findByCGPARange(@Param("minCGPA") Double minCGPA, @Param("maxCGPA") Double maxCGPA);

    /**
     * Find at-risk students (low CGPA)
     * 
     * @param cgpaThreshold CGPA threshold
     * @return List of at-risk students
     */
    List<Student> findByCurrentCGPALessThan(Double cgpaThreshold);

    /**
     * Find high-performing students
     * 
     * @param cgpaThreshold CGPA threshold
     * @return List of high-performing students
     */
    List<Student> findByCurrentCGPAGreaterThanEqual(Double cgpaThreshold);

    /**
     * Count students by department
     * 
     * @param department Department name
     * @return Count of students
     */
    long countByDepartment(String department);

    /**
     * Find active students
     * 
     * @return List of active students
     */
    List<Student> findByStatusAndIsActiveTrue(String status);
}

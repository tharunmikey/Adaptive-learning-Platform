package com.alp.repository;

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
 * Course Repository - Data access for Course entities
 * 
 * Provides database operations for Course entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    /**
     * Find course by code
     * 
     * @param courseCode Course code
     * @return Optional containing course if found
     */
    Optional<Course> findByCourseCode(String courseCode);

    /**
     * Find courses by teacher
     * 
     * @param teacherId Teacher ID
     * @return List of courses taught by teacher
     */
    @Query("SELECT c FROM Course c WHERE c.teacher.id = :teacherId")
    List<Course> findByTeacherId(@Param("teacherId") Long teacherId);

    /**
     * Find courses by department
     * 
     * @param department Department name
     * @param pageable Pagination info
     * @return Page of courses in department
     */
    Page<Course> findByDepartment(String department, Pageable pageable);

    /**
     * Find courses by semester
     * 
     * @param semester Semester
     * @return List of courses in semester
     */
    List<Course> findBySemester(String semester);

    /**
     * Find active courses
     * 
     * @return List of active courses
     */
    List<Course> findByIsActiveTrue();

    /**
     * Search courses by name or code
     * 
     * @param searchTerm Search term
     * @return List of matching courses
     */
    @Query("SELECT c FROM Course c WHERE c.courseName LIKE %:searchTerm% OR c.courseCode LIKE %:searchTerm%")
    List<Course> searchCourses(@Param("searchTerm") String searchTerm);

    /**
     * Count courses by teacher
     * 
     * @param teacherId Teacher ID
     * @return Count of courses
     */
    long countByTeacherId(Long teacherId);

    /**
     * Find courses by credit range
     * 
     * @param minCredits Minimum credits
     * @param maxCredits Maximum credits
     * @return List of courses in credit range
     */
    List<Course> findByCreditsGreaterThanEqualAndCreditsLessThanEqual(Integer minCredits, Integer maxCredits);
}

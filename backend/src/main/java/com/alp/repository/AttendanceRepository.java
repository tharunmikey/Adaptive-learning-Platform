package com.alp.repository;

import com.alp.model.Attendance;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

/**
 * Attendance Repository - Data access for Attendance entities
 * 
 * Provides database operations for Attendance entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    /**
     * Find attendance records for a student
     * 
     * @param studentId Student ID
     * @return List of attendance records
     */
    List<Attendance> findByStudentId(Long studentId);

    /**
     * Find attendance records for student in course
     * 
     * @param studentId Student ID
     * @param courseId Course ID
     * @return List of attendance records
     */
    @Query("SELECT a FROM Attendance a WHERE a.student.id = :studentId AND a.course.id = :courseId")
    List<Attendance> findByStudentAndCourse(@Param("studentId") Long studentId, @Param("courseId") Long courseId);

    /**
     * Find attendance records for course
     * 
     * @param courseId Course ID
     * @param pageable Pagination info
     * @return Page of attendance records
     */
    Page<Attendance> findByCourseId(Long courseId, Pageable pageable);

    /**
     * Find present records
     * 
     * @param studentId Student ID
     * @return List of present attendance records
     */
    @Query("SELECT a FROM Attendance a WHERE a.student.id = :studentId AND a.isPresent = true")
    List<Attendance> findPresentRecords(@Param("studentId") Long studentId);

    /**
     * Find absent records
     * 
     * @param studentId Student ID
     * @return List of absent attendance records
     */
    @Query("SELECT a FROM Attendance a WHERE a.student.id = :studentId AND a.isPresent = false")
    List<Attendance> findAbsentRecords(@Param("studentId") Long studentId);

    /**
     * Find attendance by date range
     * 
     * @param studentId Student ID
     * @param startDate Start date
     * @param endDate End date
     * @return List of attendance records in date range
     */
    @Query("SELECT a FROM Attendance a WHERE a.student.id = :studentId AND a.attendanceDate BETWEEN :startDate AND :endDate")
    List<Attendance> findByDateRange(@Param("studentId") Long studentId, @Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);

    /**
     * Get attendance percentage for student-course
     * 
     * @param studentId Student ID
     * @param courseId Course ID
     * @return Average attendance percentage
     */
    @Query("SELECT AVG(a.attendancePercentage) FROM Attendance a WHERE a.student.id = :studentId AND a.course.id = :courseId")
    Double getAttendancePercentage(@Param("studentId") Long studentId, @Param("courseId") Long courseId);

    /**
     * Find low-attendance records
     * 
     * @param threshold Attendance threshold
     * @return List of students below threshold
     */
    @Query("SELECT DISTINCT a.student.id FROM Attendance a WHERE a.attendancePercentage < :threshold GROUP BY a.student.id")
    List<Long> findLowAttendanceStudents(@Param("threshold") Double threshold);

    /**
     * Count present days for student-course
     * 
     * @param studentId Student ID
     * @param courseId Course ID
     * @return Count of present days
     */
    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.student.id = :studentId AND a.course.id = :courseId AND a.isPresent = true")
    long countPresentDays(@Param("studentId") Long studentId, @Param("courseId") Long courseId);
}

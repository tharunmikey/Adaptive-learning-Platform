package com.alp.repository;

import com.alp.model.Teacher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Teacher Repository - Data access for Teacher entities
 * 
 * Provides database operations for Teacher entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface TeacherRepository extends JpaRepository<Teacher, Long> {

    /**
     * Find teacher by employee ID
     * 
     * @param employeeId Employee ID
     * @return Optional containing teacher if found
     */
    Optional<Teacher> findByEmployeeId(String employeeId);

    /**
     * Find teacher by email
     * 
     * @param email Teacher email
     * @return Optional containing teacher if found
     */
    Optional<Teacher> findByEmail(String email);

    /**
     * Find teachers by department
     * 
     * @param department Department name
     * @param pageable Pagination info
     * @return Page of teachers in department
     */
    Page<Teacher> findByDepartment(String department, Pageable pageable);

    /**
     * Find teachers by specialization
     * 
     * @param specialization Teacher specialization
     * @return List of teachers with specialization
     */
    List<Teacher> findBySpecialization(String specialization);

    /**
     * Find approved teachers
     * 
     * @return List of approved teachers
     */
    @Query("SELECT t FROM Teacher t WHERE t.isApproved = true AND t.status = 'ACTIVE'")
    List<Teacher> findApprovedTeachers();

    /**
     * Find active teachers
     * 
     * @return List of active teachers
     */
    List<Teacher> findByStatusAndIsActiveTrueAndIsApprovedTrue(String status);

    /**
     * Find pending approval teachers
     * 
     * @return List of teachers awaiting approval
     */
    @Query("SELECT t FROM Teacher t WHERE t.isApproved = false")
    List<Teacher> findPendingApproval();

    /**
     * Count teachers by department
     * 
     * @param department Department name
     * @return Count of teachers
     */
    long countByDepartment(String department);

    /**
     * Search teachers by name or email
     * 
     * @param searchTerm Search term
     * @return List of matching teachers
     */
    @Query("SELECT t FROM Teacher t WHERE t.firstName LIKE %:searchTerm% OR t.lastName LIKE %:searchTerm% OR t.email LIKE %:searchTerm%")
    List<Teacher> searchTeachers(@Param("searchTerm") String searchTerm);

    /**
     * Find teachers by qualification
     * 
     * @param qualification Qualification
     * @return List of teachers with qualification
     */
    List<Teacher> findByQualificationsContaining(String qualification);
}

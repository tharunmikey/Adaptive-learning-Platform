package com.alp.repository;

import com.alp.model.AuditLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * AuditLog Repository - Data access for AuditLog entities
 * 
 * Provides database operations for AuditLog entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {

    /**
     * Find audit logs for a user
     * 
     * @param userId User ID
     * @return List of user's audit logs
     */
    List<AuditLog> findByUserId(Long userId);

    /**
     * Find audit logs by entity type
     * 
     * @param entityType Entity type
     * @param pageable Pagination info
     * @return Page of audit logs for entity type
     */
    Page<AuditLog> findByEntityType(String entityType, Pageable pageable);

    /**
     * Find audit logs by action
     * 
     * @param action Action performed
     * @return List of logs for action
     */
    List<AuditLog> findByAction(String action);

    /**
     * Find logs for specific entity
     * 
     * @param entityType Entity type
     * @param entityId Entity ID
     * @return List of logs for entity
     */
    @Query("SELECT al FROM AuditLog al WHERE al.entityType = :entityType AND al.entityId = :entityId ORDER BY al.createdAt DESC")
    List<AuditLog> findByEntity(@Param("entityType") String entityType, @Param("entityId") String entityId);

    /**
     * Find logs by date range
     * 
     * @param startDate Start date
     * @param endDate End date
     * @return List of logs in date range
     */
    @Query("SELECT al FROM AuditLog al WHERE al.createdAt BETWEEN :startDate AND :endDate ORDER BY al.createdAt DESC")
    List<AuditLog> findByDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    /**
     * Find create operations
     * 
     * @param entityType Entity type
     * @return List of create operations
     */
    @Query("SELECT al FROM AuditLog al WHERE al.entityType = :entityType AND al.action = 'CREATE'")
    List<AuditLog> findCreateOperations(@Param("entityType") String entityType);

    /**
     * Find update operations
     * 
     * @param entityType Entity type
     * @return List of update operations
     */
    @Query("SELECT al FROM AuditLog al WHERE al.entityType = :entityType AND al.action = 'UPDATE'")
    List<AuditLog> findUpdateOperations(@Param("entityType") String entityType);

    /**
     * Find delete operations
     * 
     * @param entityType Entity type
     * @return List of delete operations
     */
    @Query("SELECT al FROM AuditLog al WHERE al.entityType = :entityType AND al.action = 'DELETE'")
    List<AuditLog> findDeleteOperations(@Param("entityType") String entityType);

    /**
     * Find logs by IP address
     * 
     * @param ipAddress IP address
     * @return List of logs from IP
     */
    List<AuditLog> findByIpAddress(String ipAddress);

    /**
     * Get user activity summary
     * 
     * @param userId User ID
     * @param days Number of days
     * @return Count of activities
     */
    @Query(value = "SELECT COUNT(*) FROM audit_log WHERE user_id = :userId AND created_at >= DATE_SUB(NOW(), INTERVAL :days DAY)", nativeQuery = true)
    long getUserActivityCount(@Param("userId") Long userId, @Param("days") Integer days);

    /**
     * Delete old logs
     * 
     * @param cutoffDate Date cutoff
     */
    @Query(value = "DELETE FROM audit_log WHERE created_at < :cutoffDate", nativeQuery = true)
    void deleteOldLogs(@Param("cutoffDate") LocalDateTime cutoffDate);
}

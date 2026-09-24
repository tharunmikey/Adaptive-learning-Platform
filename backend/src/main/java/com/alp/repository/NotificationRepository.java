package com.alp.repository;

import com.alp.model.Notification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Notification Repository - Data access for Notification entities
 * 
 * Provides database operations for Notification entity.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    /**
     * Find notifications for a user
     * 
     * @param userId User ID
     * @param pageable Pagination info
     * @return Page of user's notifications
     */
    Page<Notification> findByUserId(Long userId, Pageable pageable);

    /**
     * Find unread notifications for user
     * 
     * @param userId User ID
     * @return List of unread notifications
     */
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId AND n.isRead = false ORDER BY n.createdAt DESC")
    List<Notification> findUnreadNotifications(@Param("userId") Long userId);

    /**
     * Find read notifications for user
     * 
     * @param userId User ID
     * @return List of read notifications
     */
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId AND n.isRead = true ORDER BY n.createdAt DESC")
    List<Notification> findReadNotifications(@Param("userId") Long userId);

    /**
     * Find notifications by type
     * 
     * @param notificationType Notification type
     * @return List of notifications of type
     */
    List<Notification> findByNotificationType(String notificationType);

    /**
     * Find recent notifications
     * 
     * @param userId User ID
     * @param days Number of days
     * @return List of recent notifications
     */
    @Query(value = "SELECT * FROM notifications WHERE user_id = :userId AND created_at >= DATE_SUB(NOW(), INTERVAL :days DAY) ORDER BY created_at DESC", nativeQuery = true)
    List<Notification> findRecentNotifications(@Param("userId") Long userId, @Param("days") Integer days);

    /**
     * Find notifications by date range
     * 
     * @param userId User ID
     * @param startDate Start date
     * @param endDate End date
     * @return List of notifications in date range
     */
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId AND n.createdAt BETWEEN :startDate AND :endDate")
    List<Notification> findByDateRange(@Param("userId") Long userId, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    /**
     * Count unread notifications
     * 
     * @param userId User ID
     * @return Count of unread notifications
     */
    @Query("SELECT COUNT(n) FROM Notification n WHERE n.user.id = :userId AND n.isRead = false")
    long countUnreadNotifications(@Param("userId") Long userId);

    /**
     * Find notifications by related entity
     * 
     * @param relatedEntityType Entity type
     * @param relatedEntityId Entity ID
     * @return List of notifications for entity
     */
    List<Notification> findByRelatedEntityTypeAndRelatedEntityId(String relatedEntityType, String relatedEntityId);

    /**
     * Delete old notifications
     * 
     * @param cutoffDate Date cutoff
     */
    @Query(value = "DELETE FROM notifications WHERE created_at < :cutoffDate", nativeQuery = true)
    void deleteOldNotifications(@Param("cutoffDate") LocalDateTime cutoffDate);
}

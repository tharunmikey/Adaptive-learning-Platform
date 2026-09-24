package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import java.time.LocalDateTime;

/**
 * Notification Entity - Stores user notifications
 * 
 * System notifications for users about various events.
 * Can be related to assessments, recommendations, or announcements.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Entity
@Table(name = "notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @NotBlank(message = "Notification title is required")
    @Column(nullable = false, length = 200)
    private String title;

    @NotBlank(message = "Notification message is required")
    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Column(length = 100)
    @Builder.Default
    private String notificationType = "INFO";

    @Column(length = 50)
    private String relatedEntityType;

    @Column(length = 100)
    private String relatedEntityId;

    @Column(name = "is_read", nullable = false)
    @Builder.Default
    private Boolean isRead = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "read_at")
    private LocalDateTime readAt;

    /**
     * Mark notification as read
     */
    public void markAsRead() {
        this.isRead = true;
        this.readAt = LocalDateTime.now();
    }

    /**
     * Check if notification is unread
     * 
     * @return true if unread
     */
    public boolean isUnread() {
        return !Boolean.TRUE.equals(isRead);
    }
}

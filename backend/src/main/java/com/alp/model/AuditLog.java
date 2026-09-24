package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDateTime;

/**
 * AuditLog Entity - Stores audit trail for system changes
 * 
 * Records all significant changes for compliance and debugging.
 * Tracks who did what and when.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Entity
@Table(name = "audit_log", indexes = {
    @Index(name = "idx_user_id", columnList = "user_id"),
    @Index(name = "idx_entity_type", columnList = "entity_type"),
    @Index(name = "idx_action", columnList = "action"),
    @Index(name = "idx_created_at", columnList = "created_at")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "entity_type", nullable = false, length = 100)
    private String entityType;

    @Column(name = "entity_id", nullable = false, length = 50)
    private String entityId;

    @Column(nullable = false, length = 50)
    private String action;

    @Column(columnDefinition = "TEXT")
    private String oldValues;

    @Column(columnDefinition = "TEXT")
    private String newValues;

    @Column(length = 500)
    private String description;

    @Column(name = "ip_address", length = 100)
    private String ipAddress;

    @Column(name = "user_agent", length = 100)
    private String userAgent;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    /**
     * Check if this is a create action
     * 
     * @return true if action is CREATE
     */
    public boolean isCreate() {
        return "CREATE".equalsIgnoreCase(action);
    }

    /**
     * Check if this is an update action
     * 
     * @return true if action is UPDATE
     */
    public boolean isUpdate() {
        return "UPDATE".equalsIgnoreCase(action);
    }

    /**
     * Check if this is a delete action
     * 
     * @return true if action is DELETE
     */
    public boolean isDelete() {
        return "DELETE".equalsIgnoreCase(action);
    }
}

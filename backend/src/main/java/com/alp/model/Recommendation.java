package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import java.time.LocalDateTime;

/**
 * Recommendation Entity - Stores personalized recommendations for students
 * 
 * Contains AI/ML generated recommendations based on student performance.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Entity
@Table(name = "recommendations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Recommendation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @NotBlank(message = "Recommendation text is required")
    @Column(nullable = false, length = 1000)
    private String recommendationText;

    @Column(length = 100)
    @Builder.Default
    private String recommendationType = "GENERAL";

    @Column(length = 100)
    private String category;

    @Column(nullable = false)
    @Builder.Default
    private Integer priority = 3;

    @Column(length = 500)
    private String resourceUrl;

    @Column(length = 500)
    private String reasoning;

    @Column(nullable = false)
    @Builder.Default
    private Double confidence = 0.8;

    @Column(length = 50)
    @Builder.Default
    private String status = "ACTIVE";

    @Column(name = "action_taken")
    @Builder.Default
    private Boolean actionTaken = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    /**
     * Check if recommendation is high priority
     * 
     * @return true if priority is high (1)
     */
    public boolean isHighPriority() {
        return priority != null && priority <= 1;
    }

    /**
     * Check if recommendation is active
     * 
     * @return true if status is ACTIVE
     */
    public boolean isActive() {
        return "ACTIVE".equalsIgnoreCase(status);
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}

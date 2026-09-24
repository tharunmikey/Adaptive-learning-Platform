package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import java.time.LocalDateTime;

/**
 * LearningActivity Entity - Tracks student learning activities
 * 
 * Records various learning activities like assignments, projects, discussions.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Entity
@Table(name = "learning_activity")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LearningActivity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @NotBlank(message = "Activity type is required")
    @Column(name = "activity_type", nullable = false, length = 100)
    private String activityType;

    @NotBlank(message = "Activity name is required")
    @Column(nullable = false, length = 200)
    private String activityName;

    @Column(length = 1000)
    private String description;

    @Column(nullable = false)
    @Builder.Default
    private Double score = 0.0;

    @Column(nullable = false)
    @Builder.Default
    private Double maxScore = 100.0;

    @Column(name = "activity_date", nullable = false)
    private LocalDateTime activityDate;

    @Column(name = "submission_date")
    private LocalDateTime submissionDate;

    @Column(length = 50)
    @Builder.Default
    private String status = "IN_PROGRESS";

    @Column(length = 500)
    private String feedback;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    /**
     * Calculate percentage score for activity
     * 
     * @return Percentage score
     */
    public Double getPercentage() {
        if (maxScore == null || maxScore <= 0) {
            return 0.0;
        }
        return (score / maxScore) * 100;
    }

    /**
     * Check if activity is submitted
     * 
     * @return true if activity is submitted
     */
    public boolean isSubmitted() {
        return "SUBMITTED".equalsIgnoreCase(status) || "GRADED".equalsIgnoreCase(status);
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}

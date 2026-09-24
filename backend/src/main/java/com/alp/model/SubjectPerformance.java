package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDateTime;

/**
 * SubjectPerformance Entity - Tracks student performance per subject
 * 
 * Aggregates student performance data for each subject they are enrolled in.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Entity
@Table(name = "subject_performance")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SubjectPerformance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subject_id", nullable = false)
    private Subject subject;

    @Column(nullable = false)
    @Builder.Default
    private Double averageScore = 0.0;

    @Column(nullable = false)
    @Builder.Default
    private Integer assessmentCount = 0;

    @Column(nullable = false)
    @Builder.Default
    private Double attendancePercentage = 0.0;

    @Column(nullable = false)
    @Builder.Default
    private Double activityScore = 0.0;

    @Column(nullable = false)
    @Builder.Default
    private Double engagementScore = 0.0;

    @Column(length = 50)
    private String performanceLevel;

    @Column(length = 50)
    private String riskLevel;

    @Column(nullable = false)
    @Builder.Default
    private Boolean needsImprovement = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    /**
     * Calculate overall performance level
     * 
     * @return Performance level (EXCELLENT, GOOD, AVERAGE, POOR)
     */
    public String calculatePerformanceLevel() {
        if (averageScore >= 80) return "EXCELLENT";
        if (averageScore >= 70) return "GOOD";
        if (averageScore >= 60) return "AVERAGE";
        return "POOR";
    }

    /**
     * Calculate risk level based on performance
     * 
     * @return Risk level (LOW, MEDIUM, HIGH)
     */
    public String calculateRiskLevel() {
        if (averageScore >= 70 && attendancePercentage >= 75) return "LOW";
        if (averageScore >= 60 && attendancePercentage >= 70) return "MEDIUM";
        return "HIGH";
    }

    /**
     * Update performance metrics
     * 
     * @param score New score
     * @param count Assessment count
     */
    public void updateMetrics(Double score, Integer count) {
        this.averageScore = score;
        this.assessmentCount = count;
        this.performanceLevel = calculatePerformanceLevel();
        this.riskLevel = calculateRiskLevel();
        this.needsImprovement = averageScore < 60 || attendancePercentage < 75;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}

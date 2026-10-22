package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDateTime;

/**
 * AssessmentResult Entity - Represents a student's result in an assessment
 * 
 * Links student to assessment and stores their performance data.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "assessment_results")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class AssessmentResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "result_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "assessments", "attendances", "gapAnalyses", "learningPaths", "notifications", "blockchainCertificates"})
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assessment_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "results", "course", "subject", "createdBy_user"})
    private Assessment assessment;

    @Column(name = "obtained_marks", nullable = false)
    @Builder.Default
    private Double obtainedMarks = 0.0;

    @Column(length = 10)
    private String grade;

    @Column(name = "result_status", length = 50)
    @Builder.Default
    private String resultStatus = "PENDING";

    @Column(nullable = false)
    @Builder.Default
    private Double percentage = 0.0;

    @Column(nullable = false)
    @Builder.Default
    private Boolean isPassed = false;

    @Column(name = "submission_date")
    private LocalDateTime submissionDate;

    @Column(name = "grading_date")
    private LocalDateTime gradingDate;

    @Column(length = 500)
    private String feedback;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    /**
     * Calculate grade based on percentage
     * 
     * @return Letter grade (A, B, C, D, F)
     */
    public String calculateGrade() {
        if (percentage >= 90) return "A";
        if (percentage >= 80) return "B";
        if (percentage >= 70) return "C";
        if (percentage >= 60) return "D";
        return "F";
    }

    /**
     * Calculate percentage from obtained marks
     * 
     * @param totalMarks Total marks for assessment
     */
    public void calculatePercentage(Double totalMarks) {
        if (totalMarks != null && totalMarks > 0) {
            this.percentage = (obtainedMarks / totalMarks) * 100;
            this.grade = calculateGrade();
            this.isPassed = percentage >= 40;
        }
    }

    /**
     * Check if result is passed
     * 
     * @return true if student passed assessment
     */
    public boolean hasPassed() {
        return Boolean.TRUE.equals(isPassed);
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}

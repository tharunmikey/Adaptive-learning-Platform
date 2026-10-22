package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Assessment Entity - Represents an assessment/exam/quiz
 * 
 * Links to subject and teacher who created it.
 * Contains assessment metadata and results.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "assessments")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Assessment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "assessment_id")
    private Long id;

    @NotBlank(message = "Assessment code is required")
    @Column(name = "assessment_code", nullable = false, unique = true, length = 100)
    private String assessmentCode;

    @NotBlank(message = "Assessment title is required")
    @Column(nullable = false, length = 200)
    private String title;

    @Column(length = 1000)
    private String description;

    @Column(length = 50)
    @Builder.Default
    private String assessmentType = "EXAM";

    @Column(nullable = false)
    @Builder.Default
    private Double totalMarks = 100.0;

    @Column(nullable = false)
    @Builder.Default
    private Double passingMarks = 40.0;

    @Column(name = "assessment_date")
    @Builder.Default
    private LocalDateTime assessmentDate = LocalDateTime.now();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subject_id")
    private Subject subject;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "teacher_id")
    private Teacher createdBy_user;

    @Column(length = 50)
    @Builder.Default
    private String status = "DRAFT";

    @Column(nullable = false)
    @Builder.Default
    private Boolean isActive = true;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    @OneToMany(mappedBy = "assessment", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @Builder.Default
    @com.fasterxml.jackson.annotation.JsonIgnore
    private List<AssessmentResult> results = new ArrayList<>();

    /**
     * Get result count for this assessment
     * 
     * @return Number of students who took assessment
     */
    public Integer getResultCount() {
        return results != null ? results.size() : 0;
    }

    /**
     * Get average score for this assessment
     * 
     * @return Average marks obtained across all students
     */
    public Double getAverageScore() {
        if (results == null || results.isEmpty()) {
            return 0.0;
        }
        return results.stream()
            .mapToDouble(r -> r.getObtainedMarks() != null ? r.getObtainedMarks() : 0.0)
            .average()
            .orElse(0.0);
    }

    /**
     * Check if assessment is published
     * 
     * @return true if assessment status is PUBLISHED
     */
    public boolean isPublished() {
        return "PUBLISHED".equalsIgnoreCase(status);
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}

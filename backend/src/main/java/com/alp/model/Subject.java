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
 * Subject Entity - Represents a subject within a course
 * 
 * Links courses to their subjects and student performance data.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "subjects")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Subject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "subject_id")
    private Long id;

    @NotBlank(message = "Subject code is required")
    @Column(name = "subject_code", nullable = false, unique = true, length = 50)
    private String subjectCode;

    @NotBlank(message = "Subject name is required")
    @Column(nullable = false, length = 200)
    private String subjectName;

    @Column(length = 1000)
    private String description;

    @Column(nullable = false)
    @Builder.Default
    private Integer credits = 3;

    @Column(length = 50)
    private String semester;

    @Column(nullable = false)
    @Builder.Default
    private Double weightage = 1.0;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Column(nullable = false)
    @Builder.Default
    private Boolean isActive = true;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "subject", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @Builder.Default
    private List<SubjectPerformance> subjectPerformances = new ArrayList<>();

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "subject", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @Builder.Default
    private List<Assessment> assessments = new ArrayList<>();

    /**
     * Get average performance for this subject
     * 
     * @return Average score across all students
     */
    public Double getAveragePerformance() {
        if (subjectPerformances == null || subjectPerformances.isEmpty()) {
            return 0.0;
        }
        return subjectPerformances.stream()
            .mapToDouble(p -> p.getAverageScore() != null ? p.getAverageScore() : 0.0)
            .average()
            .orElse(0.0);
    }

    /**
     * Get assessment count for this subject
     * 
     * @return Number of assessments in subject
     */
    public Integer getAssessmentCount() {
        return assessments != null ? assessments.size() : 0;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}

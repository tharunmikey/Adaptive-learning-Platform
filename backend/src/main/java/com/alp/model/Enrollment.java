package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDateTime;

/**
 * Enrollment Entity - Represents student enrollment in a course
 * 
 * Junction table linking students and courses (N:M relationship).
 * Tracks enrollment status and completion data.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@Entity
@Table(name = "enrollments")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Enrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Column(name = "enrollment_status", length = 50)
    @Builder.Default
    private String enrollmentStatus = "ACTIVE";

    @Column(name = "enrollment_date", nullable = false)
    @Builder.Default
    private LocalDateTime enrollmentDate = LocalDateTime.now();

    @Column(name = "completion_date")
    private LocalDateTime completionDate;

    @Column(nullable = false)
    @Builder.Default
    private Double courseGPA = 0.0;

    @Column(nullable = false)
    @Builder.Default
    private Double attendancePercentage = 0.0;

    @Column(length = 50)
    private String grade;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    /**
     * Check if enrollment is completed
     * 
     * @return true if course is completed
     */
    public boolean isCompleted() {
        return "COMPLETED".equalsIgnoreCase(enrollmentStatus);
    }

    /**
     * Check if enrollment is active
     * 
     * @return true if enrollment is active
     */
    public boolean isActive() {
        return "ACTIVE".equalsIgnoreCase(enrollmentStatus);
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}

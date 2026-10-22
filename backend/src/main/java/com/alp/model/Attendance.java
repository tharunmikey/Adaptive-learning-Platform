package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Attendance Entity - Tracks student attendance in courses
 * 
 * Records daily/session-wise attendance for students.
 * Links to student and course for attendance tracking.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "attendance")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "attendance_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "attendances", "assessments", "gapAnalyses", "learningPaths", "notifications", "blockchainCertificates"})
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "attendances", "assessments", "courseMaterials", "subjects", "announcements", "enrolledStudents"})
    private Course course;

    @Column(name = "attendance_date", nullable = false)
    private LocalDate attendanceDate;

    @Column(nullable = false)
    @Builder.Default
    private Boolean isPresent = true;

    @Column(length = 50)
    private String status;

    @Column(nullable = false)
    @Builder.Default
    private Double attendancePercentage = 0.0;

    @Column(length = 500)
    private String remarks;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    /**
     * Check if attendance is marked present
     * 
     * @return true if student was present
     */
    public boolean wasPresent() {
        return Boolean.TRUE.equals(isPresent);
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}

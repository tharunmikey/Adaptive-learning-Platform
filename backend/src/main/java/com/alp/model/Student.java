package com.alp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import javax.validation.constraints.NotBlank;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

/**
 * Student Entity - Represents a student in the system
 * 
 * Extends User with student-specific attributes.
 * Links to enrollments, assessments, and performance data.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@DiscriminatorValue("STUDENT")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Student extends User {

    @NotBlank(message = "Enrollment number is required")
    @Column(nullable = false, unique = true, length = 50)
    private String enrollmentNumber;

    @Column(nullable = false)
    private Double currentCGPA = 0.0;

    @Column(nullable = false)
    private Double previousCGPA = 0.0;

    @Column(length = 50)
    private String department;

    @Column(length = 50)
    private String semester;

    @Column(length = 50)
    private String branch;

    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;

    @Column(length = 50)
    private String gender;

    @Column(length = 50)
    private String bloodGroup;

    @Column(length = 20)
    private String rollNumber;

    @Column(name = "admission_date")
    private LocalDate admissionDate;

    @Column(name = "expected_graduation_date")
    private LocalDate expectedGraduationDate;

    @Column(length = 50)
    private String status = "ACTIVE";

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Enrollment> enrollments = new ArrayList<>();

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<AssessmentResult> assessmentResults = new ArrayList<>();

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Attendance> attendanceRecords = new ArrayList<>();

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<LearningActivity> learningActivities = new ArrayList<>();

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<SubjectPerformance> subjectPerformances = new ArrayList<>();

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Recommendation> recommendations = new ArrayList<>();

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<PerformancePrediction> performancePredictions = new ArrayList<>();

    /**
     * Calculate average assessment score
     * 
     * @return Average score from all assessments
     */
    public Double calculateAverageScore() {
        if (assessmentResults == null || assessmentResults.isEmpty()) {
            return 0.0;
        }
        return assessmentResults.stream()
            .mapToDouble(AssessmentResult::getObtainedMarks)
            .average()
            .orElse(0.0);
    }

    /**
     * Get overall attendance percentage
     * 
     * @return Average attendance across all courses
     */
    public Double getOverallAttendance() {
        if (attendanceRecords == null || attendanceRecords.isEmpty()) {
            return 0.0;
        }
        return attendanceRecords.stream()
            .mapToDouble(a -> a.getAttendancePercentage() != null ? a.getAttendancePercentage() : 0.0)
            .average()
            .orElse(0.0);
    }
}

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
 * Teacher Entity - Represents a teacher/instructor in the system
 * 
 * Extends User with teacher-specific attributes.
 * Links to courses taught and assessments created.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@DiscriminatorValue("TEACHER")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Teacher extends User {

    @NotBlank(message = "Employee ID is required")
    @Column(nullable = false, unique = true, length = 50)
    private String employeeId;

    @Column(length = 100)
    private String department;

    @Column(length = 100)
    private String designation;

    @Column(length = 50)
    private String specialization;

    @Column(length = 20)
    private String qualifications;

    @Column(name = "joining_date")
    private LocalDate joiningDate;

    @Column(length = 50)
    private String status = "ACTIVE";

    @Column(name = "is_approved")
    private Boolean isApproved = true;

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "teacher", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Course> coursesTaught = new ArrayList<>();

    @com.fasterxml.jackson.annotation.JsonIgnore
    @OneToMany(mappedBy = "createdBy_user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Assessment> assessmentsCreated = new ArrayList<>();

    /**
     * Get count of courses taught
     * 
     * @return Number of courses assigned to teacher
     */
    public Integer getCourseCount() {
        return coursesTaught != null ? coursesTaught.size() : 0;
    }

    /**
     * Get count of assessments created
     * 
     * @return Number of assessments created by teacher
     */
    public Integer getAssessmentCount() {
        return assessmentsCreated != null ? assessmentsCreated.size() : 0;
    }
}

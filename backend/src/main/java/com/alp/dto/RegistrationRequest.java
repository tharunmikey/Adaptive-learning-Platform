package com.alp.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;

/**
 * Registration payload for creating a new user.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegistrationRequest {

    private String firstName;
    private String lastName;
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Email should be valid")
    private String email;

    @NotBlank(message = "Password is required")
    private String password;

    private String phoneNumber;
    private String role = "STUDENT";
    private String course;
    private String department;
    private String semester;
    private String enrollmentNumber;
    private String studentId; // Alias for enrollmentNumber
    private String employeeId;
    private String specialization;

    public String getFirstName() {
        if (firstName != null && !firstName.isBlank()) return firstName;
        if (fullName != null && !fullName.isBlank()) {
            String[] parts = fullName.trim().split("\\s+", 2);
            return parts[0];
        }
        return "Student";
    }

    public String getLastName() {
        if (lastName != null && !lastName.isBlank()) return lastName;
        if (fullName != null && !fullName.isBlank()) {
            String[] parts = fullName.trim().split("\\s+", 2);
            return parts.length > 1 ? parts[1] : parts[0];
        }
        return "Student";
    }

    public String getEnrollmentNumber() {
        if (enrollmentNumber != null && !enrollmentNumber.isBlank()) return enrollmentNumber;
        if (studentId != null && !studentId.isBlank()) return studentId;
        return "STU" + System.currentTimeMillis();
    }
}

package com.alp.controller;

import com.alp.dto.ApiResponse;
import com.alp.dto.AuthRequest;
import com.alp.dto.AuthResponse;
import com.alp.dto.RegistrationRequest;
import com.alp.model.Student;
import com.alp.model.Teacher;
import com.alp.model.User;
import com.alp.repository.UserRepository;
import com.alp.security.JwtService;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.validation.Valid;

/**
 * Handles authentication and registration endpoints.
 */
@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final JdbcTemplate jdbcTemplate;

    public AuthController(AuthenticationManager authenticationManager,
                          UserRepository userRepository,
                          PasswordEncoder passwordEncoder,
                          JwtService jwtService,
                          JdbcTemplate jdbcTemplate) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.jdbcTemplate = jdbcTemplate;
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody AuthRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);

        User user = userRepository.findByEmail(request.getEmail()).orElseThrow();
        String token = jwtService.generateToken(user);

        AuthResponse response = AuthResponse.builder()
                .token(token)
                .type("Bearer")
                .userId(user.getId())
                .email(user.getEmail())
                .role(user.getClass().getSimpleName().toUpperCase())
                .build();

        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<User>> register(@Valid @RequestBody RegistrationRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Email already registered"));
        }

        String role = (request.getRole() == null || request.getRole().isBlank()) ? "STUDENT" : request.getRole().toUpperCase();
        // Prevent registering as ADMIN via public registration endpoint
        if ("ADMIN".equals(role)) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Admin accounts cannot be registered publicly"));
        }

        String rawPhone = request.getPhoneNumber();
        String cleanPhone = (rawPhone != null && !rawPhone.isBlank()) ? rawPhone.replaceAll("[^0-9+]", "") : "+919876543210";
        if (cleanPhone.length() < 7) cleanPhone = "+919876543210";

        String fName = request.getFirstName() != null && !request.getFirstName().isBlank() ? request.getFirstName() : "Student";
        String lName = request.getLastName() != null && !request.getLastName().isBlank() ? request.getLastName() : fName;

        User user;
        if ("TEACHER".equals(role)) {
            Teacher teacher = new Teacher();
            teacher.setFirstName(fName);
            teacher.setLastName(lName);
            teacher.setEmail(request.getEmail());
            teacher.setPassword(passwordEncoder.encode(request.getPassword()));
            teacher.setPhoneNumber(cleanPhone);
            teacher.setIsActive(true);
            teacher.setEmployeeId(request.getEmployeeId() == null ? "EMP" + System.currentTimeMillis() : request.getEmployeeId());
            teacher.setDepartment(request.getDepartment());
            teacher.setSpecialization(request.getSpecialization());
            teacher.setStatus("ACTIVE");
            user = teacher;
        } else {
            Student student = new Student();
            student.setFirstName(fName);
            student.setLastName(lName);
            student.setEmail(request.getEmail());
            student.setPassword(passwordEncoder.encode(request.getPassword()));
            student.setPhoneNumber(cleanPhone);
            student.setIsActive(true);
            student.setEnrollmentNumber(request.getEnrollmentNumber());
            student.setDepartment(request.getDepartment() != null ? request.getDepartment() : "Computer Science and Engineering");
            student.setSemester(request.getSemester() != null ? request.getSemester() : "6");
            student.setStatus("ACTIVE");
            user = student;
        }

        User savedUser = userRepository.save(user);

        // Synchronize with students or teachers table in MySQL
        if (savedUser instanceof Student) {
            try {
                int academicYear = 3;
                try {
                    String sem = ((Student) savedUser).getSemester();
                    if (sem != null && !sem.trim().isEmpty()) {
                        academicYear = (int) Math.ceil(Double.parseDouble(sem.replaceAll("[^0-9]", "")) / 2.0);
                        if (academicYear <= 0) academicYear = 3;
                    }
                } catch (Exception ignored) {}

                jdbcTemplate.update(
                    "INSERT INTO students (user_id, enrollment_number, academic_year, cgpa, total_attendance_percentage) " +
                    "VALUES (?, ?, ?, 0.0, 100.0) ON DUPLICATE KEY UPDATE enrollment_number = VALUES(enrollment_number)",
                    savedUser.getId(), ((Student) savedUser).getEnrollmentNumber(), academicYear
                );
            } catch (Exception e) {
                System.err.println("[Auth] Student table sync warning: " + e.getMessage());
            }
        } else if (savedUser instanceof Teacher) {
            try {
                jdbcTemplate.update(
                    "INSERT INTO teachers (user_id, employee_id, specialization) " +
                    "VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE employee_id = VALUES(employee_id)",
                    savedUser.getId(), ((Teacher) savedUser).getEmployeeId(), ((Teacher) savedUser).getSpecialization()
                );
            } catch (Exception e) {
                System.err.println("[Auth] Teacher table sync warning: " + e.getMessage());
            }
        }

        return ResponseEntity.ok(ApiResponse.success("Account created successfully", savedUser));
    }
}

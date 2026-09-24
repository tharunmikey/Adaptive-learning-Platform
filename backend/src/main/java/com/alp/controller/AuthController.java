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

    public AuthController(AuthenticationManager authenticationManager,
                         UserRepository userRepository,
                         PasswordEncoder passwordEncoder,
                         JwtService jwtService) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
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

        User user;
        switch (request.getRole().toUpperCase()) {
            case "TEACHER":
                Teacher teacher = new Teacher();
                teacher.setFirstName(request.getFirstName());
                teacher.setLastName(request.getLastName());
                teacher.setEmail(request.getEmail());
                teacher.setPassword(passwordEncoder.encode(request.getPassword()));
                teacher.setPhoneNumber(request.getPhoneNumber());
                teacher.setIsActive(true);
                teacher.setEmployeeId(request.getEmployeeId() == null ? "EMP" + System.currentTimeMillis() : request.getEmployeeId());
                teacher.setDepartment(request.getDepartment());
                teacher.setSpecialization(request.getSpecialization());
                teacher.setStatus("ACTIVE");
                user = teacher;
                break;
            case "ADMIN":
                com.alp.model.Admin admin = new com.alp.model.Admin();
                admin.setFirstName(request.getFirstName());
                admin.setLastName(request.getLastName());
                admin.setEmail(request.getEmail());
                admin.setPassword(passwordEncoder.encode(request.getPassword()));
                admin.setPhoneNumber(request.getPhoneNumber());
                admin.setIsActive(true);
                admin.setAdminId("ADM" + System.currentTimeMillis());
                user = admin;
                break;
            case "STUDENT":
            default:
                Student student = new Student();
                student.setFirstName(request.getFirstName());
                student.setLastName(request.getLastName());
                student.setEmail(request.getEmail());
                student.setPassword(passwordEncoder.encode(request.getPassword()));
                student.setPhoneNumber(request.getPhoneNumber());
                student.setIsActive(true);
                student.setEnrollmentNumber(request.getEnrollmentNumber() == null ? "STU" + System.currentTimeMillis() : request.getEnrollmentNumber());
                student.setDepartment(request.getDepartment());
                student.setSemester(request.getSemester());
                student.setStatus("ACTIVE");
                user = student;
                break;
        }

        User savedUser = userRepository.save(user);
        return ResponseEntity.ok(ApiResponse.success("Registration successful", savedUser));
    }
}

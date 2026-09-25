package com.alp.controller;

import com.alp.dto.ApiResponse;
import com.alp.exception.ResourceNotFoundException;
import com.alp.model.Admin;
import com.alp.model.Student;
import com.alp.model.Teacher;
import com.alp.model.User;
import com.alp.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * User management controller for administrative operations.
 */
@RestController
@RequestMapping("/users")
public class UserController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserController(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<User>>> getAllUsers() {
        return ResponseEntity.ok(ApiResponse.success("Users fetched successfully", userRepository.findAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<User>> getUserById(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return ResponseEntity.ok(ApiResponse.success("User fetched successfully", user));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<User>> createUser(@RequestBody Map<String, Object> req) {
        String email = (String) req.get("email");
        if (userRepository.existsByEmail(email)) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Email is already registered"));
        }

        String role = ((String) req.getOrDefault("role", "STUDENT")).toUpperCase();
        String rawPass = (String) req.getOrDefault("password", "password123");
        String encodedPass = passwordEncoder.encode(rawPass);

        User user;
        if ("TEACHER".equals(role)) {
            Teacher teacher = new Teacher();
            teacher.setEmployeeId("EMP" + System.currentTimeMillis());
            teacher.setDepartment((String) req.getOrDefault("department", "Computer Science"));
            user = teacher;
        } else if ("ADMIN".equals(role)) {
            Admin admin = new Admin();
            admin.setAdminId("ADM" + System.currentTimeMillis());
            user = admin;
        } else {
            Student student = new Student();
            student.setEnrollmentNumber("STU" + System.currentTimeMillis());
            student.setDepartment((String) req.getOrDefault("department", "Computer Science"));
            student.setSemester((String) req.getOrDefault("semester", "6"));
            student.setCurrentCGPA(8.0);
            user = student;
        }

        user.setFirstName((String) req.getOrDefault("firstName", "New"));
        user.setLastName((String) req.getOrDefault("lastName", "User"));
        user.setEmail(email);
        user.setPassword(encodedPass);
        user.setPhoneNumber((String) req.getOrDefault("phoneNumber", "9876543210"));
        user.setIsActive(true);

        User saved = userRepository.save(user);
        return ResponseEntity.ok(ApiResponse.success("User created successfully in MySQL", saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<User>> updateUser(@PathVariable Long id, @RequestBody Map<String, Object> req) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        if (req.containsKey("firstName")) user.setFirstName((String) req.get("firstName"));
        if (req.containsKey("lastName")) user.setLastName((String) req.get("lastName"));
        if (req.containsKey("phoneNumber")) user.setPhoneNumber((String) req.get("phoneNumber"));
        if (req.containsKey("isActive")) user.setIsActive(Boolean.valueOf(String.valueOf(req.get("isActive"))));

        User saved = userRepository.save(user);
        return ResponseEntity.ok(ApiResponse.success("User updated successfully", saved));
    }

    @PutMapping("/{id}/toggle-status")
    public ResponseEntity<ApiResponse<User>> toggleStatus(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        boolean nowActive = !Boolean.TRUE.equals(user.getIsActive());
        user.setIsActive(nowActive);

        User saved = userRepository.save(user);
        return ResponseEntity.ok(ApiResponse.success("User status toggled to " + (nowActive ? "ACTIVE" : "INACTIVE"), saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> deleteUser(@PathVariable Long id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.badRequest().body(ApiResponse.error("User not found"));
        }
        userRepository.deleteById(id);
        return ResponseEntity.ok(ApiResponse.success("User deleted successfully from MySQL", "Deleted ID: " + id));
    }
}

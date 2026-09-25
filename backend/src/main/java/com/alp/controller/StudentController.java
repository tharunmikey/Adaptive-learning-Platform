package com.alp.controller;

import com.alp.dto.ApiResponse;
import com.alp.exception.ResourceNotFoundException;
import com.alp.model.Student;
import com.alp.repository.StudentRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Student controller exposing student-related endpoints.
 */
@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentRepository studentRepository;

    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Student>>> getAllStudents() {
        return ResponseEntity.ok(ApiResponse.success("Students fetched successfully", studentRepository.findAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Student>> getStudentById(@PathVariable Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
        return ResponseEntity.ok(ApiResponse.success("Student fetched successfully", student));
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<ApiResponse<Student>> getStudentByEmail(@PathVariable String email) {
        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with email: " + email));
        return ResponseEntity.ok(ApiResponse.success("Student fetched successfully", student));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Student>> updateStudentProfile(@PathVariable Long id, @RequestBody Map<String, Object> updates) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));

        if (updates.containsKey("phoneNumber")) student.setPhoneNumber((String) updates.get("phoneNumber"));
        if (updates.containsKey("address")) student.setAddress((String) updates.get("address"));
        if (updates.containsKey("city")) student.setCity((String) updates.get("city"));
        if (updates.containsKey("state")) student.setState((String) updates.get("state"));
        if (updates.containsKey("gender")) student.setGender((String) updates.get("gender"));
        if (updates.containsKey("bloodGroup")) student.setBloodGroup((String) updates.get("bloodGroup"));
        if (updates.containsKey("firstName")) student.setFirstName((String) updates.get("firstName"));
        if (updates.containsKey("lastName")) student.setLastName((String) updates.get("lastName"));

        Student saved = studentRepository.save(student);
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully in MySQL", saved));
    }
}

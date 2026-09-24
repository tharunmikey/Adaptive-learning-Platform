package com.alp.controller;

import com.alp.dto.ApiResponse;
import com.alp.model.Teacher;
import com.alp.service.TeacherService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Teacher controller exposing teacher-related endpoints.
 */
@RestController
@RequestMapping("/teachers")
public class TeacherController {

    private final TeacherService teacherService;

    public TeacherController(TeacherService teacherService) {
        this.teacherService = teacherService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Teacher>>> getAllTeachers() {
        return ResponseEntity.ok(ApiResponse.success("Teachers fetched successfully", teacherService.getAllTeachers()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Teacher>> getTeacherById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Teacher fetched successfully", teacherService.getTeacherById(id)));
    }

    @GetMapping("/approved")
    public ResponseEntity<ApiResponse<List<Teacher>>> getApprovedTeachers() {
        return ResponseEntity.ok(ApiResponse.success("Approved teachers fetched successfully", teacherService.findApprovedTeachers()));
    }
}

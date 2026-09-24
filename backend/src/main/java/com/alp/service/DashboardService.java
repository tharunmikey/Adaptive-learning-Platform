package com.alp.service;

import com.alp.model.Student;
import com.alp.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * Provides summary analytics for dashboards.
 */
@Service
public class DashboardService {

    private final StudentRepository studentRepository;

    public DashboardService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Map<String, Object> getStudentDashboardSummary(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found: " + studentId));

        Map<String, Object> summary = new HashMap<>();
        summary.put("studentId", student.getId());
        summary.put("studentName", student.getFullName());
        summary.put("currentCGPA", student.getCurrentCGPA());
        summary.put("attendance", student.getOverallAttendance());
        summary.put("averageScore", student.calculateAverageScore());
        return summary;
    }
}

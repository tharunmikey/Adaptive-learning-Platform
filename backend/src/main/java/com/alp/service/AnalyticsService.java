package com.alp.service;

import com.alp.model.Student;
import com.alp.repository.AssessmentResultRepository;
import com.alp.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * Analytics service for summary metrics and reporting.
 */
@Service
public class AnalyticsService {

    private final StudentRepository studentRepository;
    private final AssessmentResultRepository assessmentResultRepository;

    public AnalyticsService(StudentRepository studentRepository, AssessmentResultRepository assessmentResultRepository) {
        this.studentRepository = studentRepository;
        this.assessmentResultRepository = assessmentResultRepository;
    }

    public Map<String, Object> getSystemOverview() {
        Map<String, Object> overview = new HashMap<>();
        overview.put("totalStudents", studentRepository.count());
        overview.put("averageScore", assessmentResultRepository.getOverallAverageScore());
        overview.put("status", "active");
        return overview;
    }

    public Map<String, Object> getStudentPerformance(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found: " + studentId));

        Map<String, Object> data = new HashMap<>();
        data.put("studentId", student.getId());
        data.put("name", student.getFullName());
        data.put("cgpa", student.getCurrentCGPA());
        data.put("attendance", student.getOverallAttendance());
        data.put("averageScore", student.calculateAverageScore());
        return data;
    }
}

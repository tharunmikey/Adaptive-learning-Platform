package com.alp.service;

import com.alp.exception.ResourceNotFoundException;
import com.alp.model.Assessment;
import com.alp.model.AssessmentResult;
import com.alp.model.Student;
import com.alp.repository.AssessmentRepository;
import com.alp.repository.AssessmentResultRepository;
import com.alp.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Assessment business service.
 */
@Service
public class AssessmentService {

    private final AssessmentRepository assessmentRepository;
    private final AssessmentResultRepository resultRepository;
    private final StudentRepository studentRepository;

    public AssessmentService(AssessmentRepository assessmentRepository,
                             AssessmentResultRepository resultRepository,
                             StudentRepository studentRepository) {
        this.assessmentRepository = assessmentRepository;
        this.resultRepository = resultRepository;
        this.studentRepository = studentRepository;
    }

    public List<Assessment> getAllAssessments() {
        return assessmentRepository.findAll();
    }

    public Assessment getAssessmentById(Long id) {
        return assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment not found with id: " + id));
    }

    public Assessment saveAssessment(Assessment assessment) {
        return assessmentRepository.save(assessment);
    }

    public List<AssessmentResult> getResultsForStudent(Long studentId) {
        if (!studentRepository.existsById(studentId)) {
            throw new ResourceNotFoundException("Student not found with id: " + studentId);
        }
        return resultRepository.findByStudentId(studentId);
    }

    public AssessmentResult recordResult(Long studentId, Long assessmentId, AssessmentResult result) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + studentId));
        Assessment assessment = getAssessmentById(assessmentId);

        java.util.Optional<AssessmentResult> existingOpt = resultRepository.findByStudentAndAssessment(studentId, assessmentId);
        AssessmentResult target = existingOpt.orElse(result);
        target.setStudent(student);
        target.setAssessment(assessment);
        target.setObtainedMarks(result.getObtainedMarks());
        if (result.getGrade() != null) target.setGrade(result.getGrade());
        if (result.getFeedback() != null) target.setFeedback(result.getFeedback());
        if (result.getResultStatus() != null) target.setResultStatus(result.getResultStatus());
        target.calculatePercentage(assessment.getTotalMarks());
        return resultRepository.save(target);
    }
}

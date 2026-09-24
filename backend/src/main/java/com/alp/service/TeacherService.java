package com.alp.service;

import com.alp.exception.ResourceNotFoundException;
import com.alp.model.Teacher;
import com.alp.repository.TeacherRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Teacher business service.
 */
@Service
public class TeacherService {

    private final TeacherRepository teacherRepository;

    public TeacherService(TeacherRepository teacherRepository) {
        this.teacherRepository = teacherRepository;
    }

    public List<Teacher> getAllTeachers() {
        return teacherRepository.findAll();
    }

    public Teacher getTeacherById(Long id) {
        return teacherRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found with id: " + id));
    }

    public List<Teacher> findApprovedTeachers() {
        return teacherRepository.findApprovedTeachers();
    }
}

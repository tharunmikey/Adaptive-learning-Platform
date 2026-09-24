package com.alp.service;

import com.alp.exception.ResourceNotFoundException;
import com.alp.model.Course;
import com.alp.repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Course business service.
 */
@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));
    }

    public Course saveCourse(Course course) {
        return courseRepository.save(course);
    }
}

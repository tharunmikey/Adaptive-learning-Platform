package com.alp.repository;

import com.alp.model.LearningGap;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LearningGapRepository extends JpaRepository<LearningGap, Long> {
    List<LearningGap> findByStudentId(Long studentId);
    List<LearningGap> findByStudentIdAndStatus(Long studentId, String status);
    List<LearningGap> findBySeverity(String severity);
}

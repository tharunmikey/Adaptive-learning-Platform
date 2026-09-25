-- ============================================================================
-- ADAPTIVE LEARNING PLATFORM - COMPLETE DATABASE SCHEMA
-- ============================================================================
-- Database: adaptive_learning_platform
-- Version: 1.0
-- Last Updated: August 2026
-- ============================================================================

-- Create Database
CREATE DATABASE IF NOT EXISTS adaptive_learning_platform;
USE adaptive_learning_platform;

-- ============================================================================
-- USERS TABLE - Base table for all system users
-- ============================================================================
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20),
    profile_picture_url VARCHAR(500),
    role ENUM('STUDENT', 'TEACHER', 'ADMIN') NOT NULL,
    status ENUM('ACTIVE', 'INACTIVE', 'SUSPENDED') DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- STUDENTS TABLE - Student-specific information
-- ============================================================================
CREATE TABLE students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL UNIQUE,
    enrollment_number VARCHAR(50) NOT NULL UNIQUE,
    date_of_birth DATE,
    gender ENUM('MALE', 'FEMALE', 'OTHER'),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(20),
    guardian_name VARCHAR(100),
    guardian_contact VARCHAR(20),
    academic_year INT NOT NULL,
    cgpa DECIMAL(3, 2) DEFAULT 0.00,
    total_attendance_percentage DECIMAL(5, 2) DEFAULT 100.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_enrollment_number (enrollment_number),
    INDEX idx_academic_year (academic_year),
    INDEX idx_cgpa (cgpa)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TEACHERS TABLE - Teacher-specific information
-- ============================================================================
CREATE TABLE teachers (
    teacher_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL UNIQUE,
    employee_id VARCHAR(50) NOT NULL UNIQUE,
    specialization VARCHAR(200),
    qualification VARCHAR(200),
    experience_years INT DEFAULT 0,
    office_location VARCHAR(200),
    office_hours TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_employee_id (employee_id),
    INDEX idx_specialization (specialization)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ADMINS TABLE - Admin-specific information
-- ============================================================================
CREATE TABLE admins (
    admin_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL UNIQUE,
    employee_id VARCHAR(50) NOT NULL UNIQUE,
    department VARCHAR(100),
    permissions JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_employee_id (employee_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- COURSES TABLE - Academic courses
-- ============================================================================
CREATE TABLE courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    course_name VARCHAR(200) NOT NULL,
    description TEXT,
    credits INT DEFAULT 3,
    academic_year INT NOT NULL,
    semester INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_course_code (course_code),
    INDEX idx_academic_year (academic_year),
    INDEX idx_semester (semester)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SUBJECTS TABLE - Topics/chapters within courses
-- ============================================================================
CREATE TABLE subjects (
    subject_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    subject_name VARCHAR(200) NOT NULL,
    description TEXT,
    chapter_number INT,
    difficulty_level ENUM('EASY', 'MEDIUM', 'HARD') DEFAULT 'MEDIUM',
    weightage DECIMAL(5, 2) DEFAULT 5.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE,
    INDEX idx_course_id (course_id),
    INDEX idx_difficulty_level (difficulty_level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ENROLLMENTS TABLE - Student course enrollments
-- ============================================================================
CREATE TABLE enrollments (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    teacher_id INT,
    enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completion_status ENUM('ACTIVE', 'COMPLETED', 'DROPPED', 'SUSPENDED') DEFAULT 'ACTIVE',
    completion_date DATE,
    internal_marks DECIMAL(5, 2) DEFAULT 0.00,
    external_marks DECIMAL(5, 2) DEFAULT 0.00,
    total_marks DECIMAL(5, 2) DEFAULT 0.00,
    grade VARCHAR(2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE,
    FOREIGN KEY (teacher_id) REFERENCES teachers(teacher_id) ON DELETE SET NULL,
    UNIQUE KEY unique_enrollment (student_id, course_id),
    INDEX idx_student_id (student_id),
    INDEX idx_course_id (course_id),
    INDEX idx_completion_status (completion_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ASSESSMENTS TABLE - Quizzes, assignments, exams
-- ============================================================================
CREATE TABLE assessments (
    assessment_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    teacher_id INT NOT NULL,
    subject_id INT,
    assessment_name VARCHAR(200) NOT NULL,
    assessment_type ENUM('QUIZ', 'ASSIGNMENT', 'MID_EXAM', 'FINAL_EXAM', 'PRACTICAL') NOT NULL,
    description TEXT,
    total_marks DECIMAL(5, 2) NOT NULL,
    passing_marks DECIMAL(5, 2),
    weightage DECIMAL(5, 2) DEFAULT 5.00,
    due_date DATETIME,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    instructions TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE,
    FOREIGN KEY (teacher_id) REFERENCES teachers(teacher_id) ON DELETE CASCADE,
    FOREIGN KEY (subject_id) REFERENCES subjects(subject_id) ON DELETE SET NULL,
    INDEX idx_course_id (course_id),
    INDEX idx_teacher_id (teacher_id),
    INDEX idx_assessment_type (assessment_type),
    INDEX idx_due_date (due_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ASSESSMENT_RESULTS TABLE - Student performance on assessments
-- ============================================================================
CREATE TABLE assessment_results (
    result_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    assessment_id INT NOT NULL,
    obtained_marks DECIMAL(5, 2),
    percentage DECIMAL(5, 2),
    passed BOOLEAN,
    submission_date DATETIME,
    grading_date DATETIME,
    feedback TEXT,
    graded_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (assessment_id) REFERENCES assessments(assessment_id) ON DELETE CASCADE,
    FOREIGN KEY (graded_by) REFERENCES teachers(teacher_id) ON DELETE SET NULL,
    UNIQUE KEY unique_result (student_id, assessment_id),
    INDEX idx_student_id (student_id),
    INDEX idx_assessment_id (assessment_id),
    INDEX idx_passed (passed)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ATTENDANCE TABLE - Student attendance records
-- ============================================================================
CREATE TABLE attendance (
    attendance_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    status ENUM('PRESENT', 'ABSENT', 'LEAVE', 'EXCUSED') NOT NULL,
    marked_by INT,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE,
    FOREIGN KEY (marked_by) REFERENCES teachers(teacher_id) ON DELETE SET NULL,
    UNIQUE KEY unique_attendance (student_id, course_id, attendance_date),
    INDEX idx_student_id (student_id),
    INDEX idx_course_id (course_id),
    INDEX idx_attendance_date (attendance_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- LEARNING_ACTIVITY TABLE - Student learning resource access logs
-- ============================================================================
CREATE TABLE learning_activity (
    activity_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    subject_id INT,
    activity_type ENUM('VIDEO', 'DOCUMENT', 'QUIZ', 'ASSIGNMENT', 'READING') NOT NULL,
    resource_name VARCHAR(300),
    resource_url VARCHAR(500),
    accessed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    time_spent_minutes INT DEFAULT 0,
    completion_status ENUM('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED') DEFAULT 'NOT_STARTED',
    completion_date DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (subject_id) REFERENCES subjects(subject_id) ON DELETE SET NULL,
    INDEX idx_student_id (student_id),
    INDEX idx_activity_type (activity_type),
    INDEX idx_accessed_at (accessed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SUBJECT_PERFORMANCE TABLE - Student performance per subject
-- ============================================================================
CREATE TABLE subject_performance (
    performance_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    subject_id INT NOT NULL,
    average_score DECIMAL(5, 2) DEFAULT 0.00,
    assignments_completed INT DEFAULT 0,
    assignments_total INT DEFAULT 0,
    quizzes_completed INT DEFAULT 0,
    quizzes_total INT DEFAULT 0,
    total_study_hours INT DEFAULT 0,
    last_assessment_score DECIMAL(5, 2),
    learning_gaps JSON,
    strength_level ENUM('EXCELLENT', 'GOOD', 'AVERAGE', 'WEAK') DEFAULT 'AVERAGE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (subject_id) REFERENCES subjects(subject_id) ON DELETE CASCADE,
    UNIQUE KEY unique_subject_performance (student_id, subject_id),
    INDEX idx_student_id (student_id),
    INDEX idx_subject_id (subject_id),
    INDEX idx_strength_level (strength_level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- RECOMMENDATIONS TABLE - AI-generated personalized recommendations
-- ============================================================================
CREATE TABLE recommendations (
    recommendation_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    subject_id INT,
    recommendation_type ENUM('STUDY_RESOURCE', 'PRACTICE_QUIZ', 'VIDEO_TUTORIAL', 'ASSIGNMENT', 'REVISION_NOTE') NOT NULL,
    recommendation_text TEXT NOT NULL,
    resource_url VARCHAR(500),
    priority_level ENUM('LOW', 'MEDIUM', 'HIGH', 'URGENT') DEFAULT 'MEDIUM',
    reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    viewed_at DATETIME,
    acted_upon_at DATETIME,
    effectiveness_rating INT,
    
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (subject_id) REFERENCES subjects(subject_id) ON DELETE SET NULL,
    INDEX idx_student_id (student_id),
    INDEX idx_recommendation_type (recommendation_type),
    INDEX idx_priority_level (priority_level),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- PERFORMANCE_PREDICTIONS TABLE - ML model predictions
-- ============================================================================
CREATE TABLE performance_predictions (
    prediction_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT,
    prediction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    predicted_score DECIMAL(5, 2),
    predicted_grade VARCHAR(2),
    confidence_score DECIMAL(5, 2),
    risk_level ENUM('LOW', 'MEDIUM', 'HIGH') DEFAULT 'LOW',
    recommendation_action TEXT,
    model_version VARCHAR(20),
    features_used JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE SET NULL,
    INDEX idx_student_id (student_id),
    INDEX idx_risk_level (risk_level),
    INDEX idx_prediction_date (prediction_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- BLOCKCHAIN_RECORDS TABLE - Blockchain verification data
-- ============================================================================
CREATE TABLE blockchain_records (
    record_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    record_type ENUM('TRANSCRIPT', 'CERTIFICATE', 'ACHIEVEMENT', 'ASSESSMENT', 'ATTENDANCE') NOT NULL,
    record_data JSON NOT NULL,
    data_hash VARCHAR(255) NOT NULL,
    blockchain_transaction_hash VARCHAR(255),
    blockchain_status ENUM('PENDING', 'VERIFIED', 'FAILED') DEFAULT 'PENDING',
    verification_timestamp DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    UNIQUE KEY unique_blockchain_record (data_hash),
    INDEX idx_student_id (student_id),
    INDEX idx_record_type (record_type),
    INDEX idx_blockchain_status (blockchain_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- NOTIFICATIONS TABLE - System notifications
-- ============================================================================
CREATE TABLE notifications (
    notification_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    notification_type ENUM('INFO', 'WARNING', 'ERROR', 'SUCCESS', 'ALERT') DEFAULT 'INFO',
    related_entity_type VARCHAR(50),
    related_entity_id INT,
    is_read BOOLEAN DEFAULT FALSE,
    read_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_is_read (is_read),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- AUDIT_LOG TABLE - System audit trail
-- ============================================================================
CREATE TABLE audit_log (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    entity_type VARCHAR(100) NOT NULL,
    entity_id VARCHAR(50) NOT NULL,
    action VARCHAR(50) NOT NULL,
    old_values TEXT,
    new_values TEXT,
    description VARCHAR(500),
    ip_address VARCHAR(100),
    user_agent VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_user_id (user_id),
    INDEX idx_entity_type (entity_type),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- RAG_DOCUMENTS TABLE - Ingested educational course documents for AI retrieval
-- ============================================================================
CREATE TABLE IF NOT EXISTS rag_documents (
    document_id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500),
    file_size_bytes BIGINT DEFAULT 0,
    subject VARCHAR(100) NOT NULL,
    topic VARCHAR(200),
    total_pages INT DEFAULT 1,
    chunk_count INT DEFAULT 0,
    status ENUM('INDEXED', 'PROCESSING', 'FAILED') DEFAULT 'INDEXED',
    uploaded_by VARCHAR(100) DEFAULT 'Teacher',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_subject (subject),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- RAG_CHUNKS TABLE - Chunked and vectorized segments of course documents
-- ============================================================================
CREATE TABLE IF NOT EXISTS rag_chunks (
    chunk_id INT PRIMARY KEY AUTO_INCREMENT,
    document_id INT,
    doc_name VARCHAR(255),
    course_code VARCHAR(50),
    chapter VARCHAR(200),
    section VARCHAR(200),
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (document_id) REFERENCES rag_documents(document_id) ON DELETE CASCADE,
    INDEX idx_doc_id (document_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- RAG_QUERIES TABLE - Student questions and RAG answers with citations
-- ============================================================================
CREATE TABLE IF NOT EXISTS rag_queries (
    query_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT DEFAULT 1,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    retrieval_used BOOLEAN DEFAULT TRUE,
    sources JSON,
    topic VARCHAR(200),
    latency_ms INT DEFAULT 120,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_student_id (student_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- QUIZ_RESULTS TABLE - Saved student quiz attempts and performance
-- ============================================================================
CREATE TABLE IF NOT EXISTS quiz_results (
    quiz_result_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT DEFAULT 1,
    topic VARCHAR(200) NOT NULL,
    total_questions INT NOT NULL,
    correct_answers INT NOT NULL,
    score_percentage DECIMAL(5,2) NOT NULL,
    details JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_student_id (student_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- LEARNING_GAPS TABLE - Dynamic student subject/topic learning gaps
-- ============================================================================
CREATE TABLE IF NOT EXISTS learning_gaps (
    gap_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    subject_id INT,
    subject_name VARCHAR(150) NOT NULL,
    score_percentage DECIMAL(5,2) NOT NULL,
    weak_topics TEXT NOT NULL,
    severity ENUM('HIGH', 'MEDIUM', 'LOW') DEFAULT 'MEDIUM',
    status ENUM('OPEN', 'IN_PROGRESS', 'RESOLVED') DEFAULT 'OPEN',
    recommended_action TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_student (student_id),
    INDEX idx_severity (severity)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE OR REPLACE VIEW performance_records AS SELECT * FROM subject_performance;
CREATE OR REPLACE VIEW learning_activities AS SELECT * FROM learning_activity;

-- ============================================================================
-- CREATE INDEXES FOR PERFORMANCE OPTIMIZATION
-- ============================================================================

-- Performance query indexes
CREATE INDEX idx_student_performance ON students(cgpa, total_attendance_percentage);
CREATE INDEX idx_enrollment_completion ON enrollments(student_id, completion_status, completion_date);
CREATE INDEX idx_assessment_subject ON assessments(subject_id, assessment_type);
CREATE INDEX idx_attendance_summary ON attendance(student_id, status, attendance_date);

-- Analytics query indexes
CREATE INDEX idx_course_enrollment ON enrollments(course_id, completion_status);
CREATE INDEX idx_result_date ON assessment_results(created_at);
CREATE INDEX idx_activity_completion ON learning_activity(student_id, completion_status);

-- ============================================================================
-- SAMPLE DATA INSERTION
-- ============================================================================

-- Insert Admin User
INSERT INTO users (email, password_hash, first_name, last_name, phone_number, role, status) VALUES
('admin@alp.edu', '$2a$10$admin_hash_bcrypt', 'Admin', 'User', '+91-9876543210', 'ADMIN', 'ACTIVE');

-- Insert Teachers
INSERT INTO users (email, password_hash, first_name, last_name, phone_number, role, status) VALUES
('dr.sharma@alp.edu', '$2a$10$teacher1_hash', 'Dr. Rajesh', 'Sharma', '+91-9123456789', 'TEACHER', 'ACTIVE'),
('dr.patel@alp.edu', '$2a$10$teacher2_hash', 'Dr. Priya', 'Patel', '+91-9234567890', 'TEACHER', 'ACTIVE'),
('dr.gupta@alp.edu', '$2a$10$teacher3_hash', 'Dr. Amit', 'Gupta', '+91-9345678901', 'TEACHER', 'ACTIVE'),
('dr.verma@alp.edu', '$2a$10$teacher4_hash', 'Dr. Neha', 'Verma', '+91-9456789012', 'TEACHER', 'ACTIVE'),
('dr.singh@alp.edu', '$2a$10$teacher5_hash', 'Dr. Vikram', 'Singh', '+91-9567890123', 'TEACHER', 'ACTIVE');

-- Insert Students (Sample data)
INSERT INTO users (email, password_hash, first_name, last_name, phone_number, role, status) VALUES
-- High Performers
('student001@alp.edu', '$2a$10$student001_hash', 'Aarav', 'Kumar', '+91-8001001001', 'STUDENT', 'ACTIVE'),
('student002@alp.edu', '$2a$10$student002_hash', 'Ananya', 'Singh', '+91-8002002002', 'STUDENT', 'ACTIVE'),
('student003@alp.edu', '$2a$10$student003_hash', 'Arjun', 'Mehta', '+91-8003003003', 'STUDENT', 'ACTIVE'),
-- Average Performers
('student004@alp.edu', '$2a$10$student004_hash', 'Bhavna', 'Sharma', '+91-8004004004', 'STUDENT', 'ACTIVE'),
('student005@alp.edu', '$2a$10$student005_hash', 'Chirag', 'Patel', '+91-8005005005', 'STUDENT', 'ACTIVE'),
('student006@alp.edu', '$2a$10$student006_hash', 'Disha', 'Gupta', '+91-8006006006', 'STUDENT', 'ACTIVE'),
('student007@alp.edu', '$2a$10$student007_hash', 'Esha', 'Verma', '+91-8007007007', 'STUDENT', 'ACTIVE'),
-- Struggling Students
('student008@alp.edu', '$2a$10$student008_hash', 'Fahim', 'Khan', '+91-8008008008', 'STUDENT', 'ACTIVE'),
('student009@alp.edu', '$2a$10$student009_hash', 'Gita', 'Nair', '+91-8009009009', 'STUDENT', 'ACTIVE'),
('student010@alp.edu', '$2a$10$student010_hash', 'Harsh', 'Desai', '+91-8010010010', 'STUDENT', 'ACTIVE'),
-- More Students
('student011@alp.edu', '$2a$10$student011_hash', 'Isha', 'Iyer', '+91-8011011011', 'STUDENT', 'ACTIVE'),
('student012@alp.edu', '$2a$10$student012_hash', 'Jatin', 'Joshi', '+91-8012012012', 'STUDENT', 'ACTIVE'),
('student013@alp.edu', '$2a$10$student013_hash', 'Kavya', 'Kulkarni', '+91-8013013013', 'STUDENT', 'ACTIVE'),
('student014@alp.edu', '$2a$10$student014_hash', 'Laxman', 'Rao', '+91-8014014014', 'STUDENT', 'ACTIVE'),
('student015@alp.edu', '$2a$10$student015_hash', 'Meera', 'Mishra', '+91-8015015015', 'STUDENT', 'ACTIVE'),
('student016@alp.edu', '$2a$10$student016_hash', 'Nikhil', 'Negi', '+91-8016016016', 'STUDENT', 'ACTIVE'),
('student017@alp.edu', '$2a$10$student017_hash', 'Olivia', 'Oak', '+91-8017017017', 'STUDENT', 'ACTIVE'),
('student018@alp.edu', '$2a$10$student018_hash', 'Pallavi', 'Pillai', '+91-8018018018', 'STUDENT', 'ACTIVE'),
('student019@alp.edu', '$2a$10$student019_hash', 'Quincy', 'Quinn', '+91-8019019019', 'STUDENT', 'ACTIVE'),
('student020@alp.edu', '$2a$10$student020_hash', 'Ravi', 'Reddy', '+91-8020020020', 'STUDENT', 'ACTIVE');

-- Insert Teacher Profiles
INSERT INTO teachers (user_id, employee_id, specialization, qualification, experience_years, office_location) VALUES
(2, 'T001', 'Data Structures & Algorithms', 'Ph.D. Computer Science', 15, 'Building A, Room 201'),
(3, 'T002', 'Database Management Systems', 'M.Tech Database Technology', 10, 'Building A, Room 202'),
(4, 'T003', 'Machine Learning & AI', 'Ph.D. Machine Learning', 12, 'Building B, Room 301'),
(5, 'T004', 'Web Technologies', 'M.Tech IT', 8, 'Building B, Room 302'),
(6, 'T005', 'Mobile Application Development', 'M.Tech Software Engineering', 9, 'Building C, Room 401');

-- Insert Student Profiles (High Performers)
INSERT INTO students (user_id, enrollment_number, date_of_birth, gender, academic_year, cgpa, total_attendance_percentage) VALUES
(7, 'CSE/20/001', '2003-05-15', 'MALE', 3, 9.2, 95),
(8, 'CSE/20/002', '2003-07-22', 'FEMALE', 3, 9.0, 92),
(9, 'CSE/20/003', '2003-04-18', 'MALE', 3, 8.8, 90),
-- Average Performers
(10, 'CSE/20/004', '2003-08-30', 'FEMALE', 3, 7.5, 85),
(11, 'CSE/20/005', '2003-09-12', 'MALE', 3, 7.3, 82),
(12, 'CSE/20/006', '2003-10-25', 'FEMALE', 3, 7.0, 80),
(13, 'CSE/20/007', '2003-11-08', 'FEMALE', 3, 6.8, 78),
-- Struggling Students
(14, 'CSE/20/008', '2003-12-20', 'MALE', 3, 5.2, 65),
(15, 'CSE/20/009', '2004-01-10', 'FEMALE', 3, 5.0, 60),
(16, 'CSE/20/010', '2004-02-14', 'MALE', 3, 4.5, 55),
-- More Students
(17, 'CSE/20/011', '2004-03-22', 'FEMALE', 3, 8.5, 88),
(18, 'CSE/20/012', '2004-04-05', 'MALE', 3, 7.8, 84),
(19, 'CSE/20/013', '2004-05-18', 'FEMALE', 3, 6.5, 75),
(20, 'CSE/20/014', '2004-06-30', 'MALE', 3, 6.2, 72),
(21, 'CSE/20/015', '2004-07-11', 'FEMALE', 3, 8.0, 86),
(22, 'CSE/20/016', '2004-08-25', 'MALE', 3, 5.8, 68),
(23, 'CSE/20/017', '2004-09-03', 'FEMALE', 3, 9.3, 96),
(24, 'CSE/20/018', '2004-10-17', 'FEMALE', 3, 7.1, 81),
(25, 'CSE/20/019', '2004-11-22', 'MALE', 3, 6.0, 70),
(26, 'CSE/20/020', '2004-12-08', 'MALE', 3, 8.3, 89);

-- Insert Courses
INSERT INTO courses (course_code, course_name, description, credits, academic_year, semester) VALUES
('CS301', 'Data Structures', 'Advanced data structures and algorithms', 4, 3, 1),
('CS302', 'Database Management Systems', 'Relational databases and SQL', 4, 3, 1),
('CS303', 'Web Technologies', 'Modern web development with React and Spring Boot', 4, 3, 1),
('CS304', 'Machine Learning', 'Introduction to ML algorithms and applications', 4, 3, 1),
('CS305', 'Mobile Development', 'Cross-platform mobile app development', 4, 3, 2);

-- Insert Subjects
INSERT INTO subjects (course_id, subject_name, chapter_number, difficulty_level, weightage) VALUES
(1, 'Arrays and Lists', 1, 'EASY', 10),
(1, 'Stacks and Queues', 2, 'MEDIUM', 15),
(1, 'Trees and Graphs', 3, 'HARD', 20),
(1, 'Sorting Algorithms', 4, 'MEDIUM', 15),
(1, 'Searching Algorithms', 5, 'EASY', 10),
(2, 'Database Design', 1, 'MEDIUM', 20),
(2, 'SQL Fundamentals', 2, 'EASY', 15),
(2, 'Advanced SQL', 3, 'HARD', 20),
(2, 'Indexing and Optimization', 4, 'HARD', 15),
(3, 'React Basics', 1, 'EASY', 15),
(3, 'React Hooks', 2, 'MEDIUM', 15),
(3, 'Spring Boot Fundamentals', 3, 'MEDIUM', 20),
(3, 'REST APIs', 4, 'MEDIUM', 15),
(4, 'ML Fundamentals', 1, 'MEDIUM', 15),
(4, 'Supervised Learning', 2, 'MEDIUM', 20),
(4, 'Neural Networks', 3, 'HARD', 20),
(5, 'Flutter Basics', 1, 'EASY', 15),
(5, 'Dart Programming', 2, 'MEDIUM', 15),
(5, 'Flutter Widgets', 3, 'MEDIUM', 20);

-- Insert Enrollments
INSERT INTO enrollments (student_id, course_id, teacher_id, completion_status, internal_marks, external_marks) VALUES
(1, 1, 1, 'ACTIVE', 45, 0),
(1, 2, 2, 'ACTIVE', 43, 0),
(1, 3, 4, 'ACTIVE', 44, 0),
(1, 4, 3, 'ACTIVE', 46, 0),
(2, 1, 1, 'ACTIVE', 43, 0),
(2, 2, 2, 'ACTIVE', 42, 0),
(2, 3, 4, 'ACTIVE', 43, 0),
(2, 4, 3, 'ACTIVE', 44, 0),
(3, 1, 1, 'ACTIVE', 42, 0),
(3, 2, 2, 'ACTIVE', 41, 0),
(3, 3, 4, 'ACTIVE', 42, 0),
(3, 4, 3, 'ACTIVE', 43, 0),
(4, 1, 1, 'ACTIVE', 38, 0),
(4, 2, 2, 'ACTIVE', 36, 0),
(4, 3, 4, 'ACTIVE', 38, 0),
(4, 4, 3, 'ACTIVE', 37, 0),
(5, 1, 1, 'ACTIVE', 36, 0),
(5, 2, 2, 'ACTIVE', 35, 0),
(5, 3, 4, 'ACTIVE', 37, 0),
(5, 4, 3, 'ACTIVE', 36, 0),
(6, 1, 1, 'ACTIVE', 35, 0),
(6, 2, 2, 'ACTIVE', 34, 0),
(6, 3, 4, 'ACTIVE', 35, 0),
(6, 4, 3, 'ACTIVE', 34, 0),
(7, 1, 1, 'ACTIVE', 33, 0),
(7, 2, 2, 'ACTIVE', 33, 0),
(7, 3, 4, 'ACTIVE', 34, 0),
(7, 4, 3, 'ACTIVE', 33, 0),
(8, 1, 1, 'ACTIVE', 25, 0),
(8, 2, 2, 'ACTIVE', 24, 0),
(8, 3, 4, 'ACTIVE', 26, 0),
(8, 4, 3, 'ACTIVE', 25, 0),
(9, 1, 1, 'ACTIVE', 23, 0),
(9, 2, 2, 'ACTIVE', 22, 0),
(9, 3, 4, 'ACTIVE', 24, 0),
(9, 4, 3, 'ACTIVE', 23, 0),
(10, 1, 1, 'ACTIVE', 20, 0),
(10, 2, 2, 'ACTIVE', 19, 0),
(10, 3, 4, 'ACTIVE', 21, 0),
(10, 4, 3, 'ACTIVE', 20, 0);

-- Insert Assessments
INSERT INTO assessments (course_id, teacher_id, subject_id, assessment_name, assessment_type, total_marks, weightage) VALUES
(1, 1, 1, 'Quiz 1 - Arrays', 'QUIZ', 10, 5),
(1, 1, 2, 'Assignment 1 - Stacks', 'ASSIGNMENT', 20, 10),
(1, 1, 3, 'Mid Exam', 'MID_EXAM', 50, 25),
(2, 2, 7, 'SQL Basics Quiz', 'QUIZ', 10, 5),
(2, 2, 8, 'Database Design Project', 'ASSIGNMENT', 30, 15),
(3, 4, 10, 'React Component Quiz', 'QUIZ', 10, 5),
(3, 4, 12, 'API Development Assignment', 'ASSIGNMENT', 25, 15),
(4, 3, 14, 'ML Fundamentals Quiz', 'QUIZ', 15, 5),
(4, 3, 15, 'Supervised Learning Project', 'ASSIGNMENT', 30, 15);

-- Insert Assessment Results (Sample data)
INSERT INTO assessment_results (student_id, assessment_id, obtained_marks, percentage, passed, grading_date) VALUES
(1, 1, 9, 90, TRUE, NOW()),
(1, 2, 18, 90, TRUE, NOW()),
(1, 3, 47, 94, TRUE, NOW()),
(2, 1, 8, 80, TRUE, NOW()),
(2, 2, 17, 85, TRUE, NOW()),
(2, 3, 45, 90, TRUE, NOW()),
(3, 1, 8, 80, TRUE, NOW()),
(3, 2, 16, 80, TRUE, NOW()),
(3, 3, 44, 88, TRUE, NOW()),
(4, 1, 7, 70, TRUE, NOW()),
(4, 2, 14, 70, TRUE, NOW()),
(4, 3, 38, 76, TRUE, NOW()),
(8, 1, 4, 40, FALSE, NOW()),
(8, 2, 8, 40, FALSE, NOW()),
(8, 3, 20, 40, FALSE, NOW()),
(9, 1, 3, 30, FALSE, NOW()),
(9, 2, 6, 30, FALSE, NOW()),
(9, 3, 18, 36, FALSE, NOW());

-- Insert Attendance Records
INSERT INTO attendance (student_id, course_id, attendance_date, status, marked_by) VALUES
(1, 1, DATE_SUB(CURDATE(), INTERVAL 30 DAY), 'PRESENT', 1),
(1, 1, DATE_SUB(CURDATE(), INTERVAL 29 DAY), 'PRESENT', 1),
(1, 1, DATE_SUB(CURDATE(), INTERVAL 28 DAY), 'PRESENT', 1),
(2, 1, DATE_SUB(CURDATE(), INTERVAL 30 DAY), 'PRESENT', 1),
(2, 1, DATE_SUB(CURDATE(), INTERVAL 29 DAY), 'PRESENT', 1),
(2, 1, DATE_SUB(CURDATE(), INTERVAL 28 DAY), 'ABSENT', 1),
(8, 1, DATE_SUB(CURDATE(), INTERVAL 30 DAY), 'ABSENT', 1),
(8, 1, DATE_SUB(CURDATE(), INTERVAL 29 DAY), 'ABSENT', 1),
(8, 1, DATE_SUB(CURDATE(), INTERVAL 28 DAY), 'PRESENT', 1),
(9, 1, DATE_SUB(CURDATE(), INTERVAL 30 DAY), 'LEAVE', 1);

-- Insert Learning Activities
INSERT INTO learning_activity (student_id, subject_id, activity_type, resource_name, time_spent_minutes, completion_status) VALUES
(1, 1, 'VIDEO', 'Arrays and Lists Tutorial', 120, 'COMPLETED'),
(1, 2, 'DOCUMENT', 'Stack Data Structure Guide', 90, 'COMPLETED'),
(1, 3, 'QUIZ', 'Trees and Graphs Assessment', 45, 'COMPLETED'),
(2, 1, 'VIDEO', 'Arrays and Lists Tutorial', 110, 'COMPLETED'),
(2, 2, 'DOCUMENT', 'Stack Data Structure Guide', 85, 'COMPLETED'),
(8, 1, 'VIDEO', 'Arrays and Lists Tutorial', 30, 'IN_PROGRESS'),
(9, 1, 'VIDEO', 'Arrays and Lists Tutorial', 20, 'NOT_STARTED');

-- Insert Subject Performance
INSERT INTO subject_performance (student_id, subject_id, average_score, assignments_completed, assignments_total, total_study_hours, strength_level) VALUES
(1, 1, 88, 2, 2, 25, 'EXCELLENT'),
(1, 2, 90, 2, 2, 28, 'EXCELLENT'),
(1, 3, 92, 1, 1, 35, 'EXCELLENT'),
(2, 1, 82, 2, 2, 22, 'GOOD'),
(2, 2, 85, 2, 2, 24, 'GOOD'),
(8, 1, 42, 1, 2, 8, 'WEAK'),
(8, 2, 40, 0, 2, 6, 'WEAK'),
(9, 1, 35, 0, 2, 5, 'WEAK');

-- Insert Recommendations
INSERT INTO recommendations (student_id, subject_id, recommendation_type, recommendation_text, priority_level, reason) VALUES
(1, 1, 'REVISION_NOTE', 'Review advanced array algorithms for better optimization', 'LOW', 'Strong performance, suggest optimization techniques'),
(2, 1, 'PRACTICE_QUIZ', 'Take additional quizzes on array operations', 'MEDIUM', 'Average score, needs reinforcement'),
(8, 1, 'VIDEO_TUTORIAL', 'Watch: Complete Arrays and Lists Fundamentals', 'URGENT', 'Weak performance on basics'),
(8, 2, 'STUDY_RESOURCE', 'Study: Stack Implementation and Operations', 'HIGH', 'Requires immediate attention'),
(9, 1, 'VIDEO_TUTORIAL', 'Watch: Introduction to Arrays', 'URGENT', 'No understanding of basics'),
(9, 2, 'ASSIGNMENT', 'Practice basic stack operations', 'HIGH', 'Needs hands-on practice');

-- Insert Performance Predictions
INSERT INTO performance_predictions (student_id, course_id, predicted_score, predicted_grade, confidence_score, risk_level, recommendation_action) VALUES
(1, 1, 92, 'A+', 95, 'LOW', 'Maintain current study pattern and explore advanced topics'),
(1, 4, 90, 'A', 92, 'LOW', 'Strong performance predicted, continue excellence'),
(2, 1, 82, 'B+', 88, 'LOW', 'Good performance, minor improvements possible'),
(4, 1, 72, 'C', 85, 'MEDIUM', 'Average performance, recommend focused study'),
(8, 1, 38, 'F', 90, 'HIGH', 'CRITICAL: At-risk student. Recommend tutoring and additional support'),
(8, 2, 36, 'F', 88, 'HIGH', 'CRITICAL: Failing prediction. Immediate intervention needed'),
(9, 1, 32, 'F', 92, 'HIGH', 'CRITICAL: Severe risk. Requires immediate guidance');

-- ============================================================================
-- VERIFY DATA INSERTION
-- ============================================================================
SELECT 'Users' as 'Table', COUNT(*) as 'Records' FROM users
UNION ALL
SELECT 'Students', COUNT(*) FROM students
UNION ALL
SELECT 'Teachers', COUNT(*) FROM teachers
UNION ALL
SELECT 'Courses', COUNT(*) FROM courses
UNION ALL
SELECT 'Subjects', COUNT(*) FROM subjects
UNION ALL
SELECT 'Enrollments', COUNT(*) FROM enrollments
UNION ALL
SELECT 'Assessments', COUNT(*) FROM assessments
UNION ALL
SELECT 'Assessment Results', COUNT(*) FROM assessment_results
UNION ALL
SELECT 'Attendance', COUNT(*) FROM attendance
UNION ALL
SELECT 'Learning Activity', COUNT(*) FROM learning_activity
UNION ALL
SELECT 'Subject Performance', COUNT(*) FROM subject_performance
UNION ALL
SELECT 'Recommendations', COUNT(*) FROM recommendations
UNION ALL
SELECT 'Performance Predictions', COUNT(*) FROM performance_predictions;

-- ============================================================================
-- END OF DATABASE SCHEMA
-- ============================================================================

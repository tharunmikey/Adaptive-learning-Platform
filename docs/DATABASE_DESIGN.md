# DATABASE DESIGN - Adaptive Learning Platform

## Database Overview

**Database Name**: `adaptive_learning_platform`  
**DBMS**: MySQL 8.0  
**Design Approach**: Normalized Relational Schema (3NF)  
**Storage Engine**: InnoDB  
**Character Set**: UTF-8MB4 (Unicode support)  

---

## Database Design Principles

1. **Normalization (3NF)**
   - Eliminate data redundancy
   - Ensure data consistency
   - Improve query performance

2. **Referential Integrity**
   - Foreign key constraints
   - Cascade delete/update rules
   - Proper relationship management

3. **Performance Optimization**
   - Strategic indexing
   - Appropriate data types
   - Query optimization

4. **Scalability**
   - Flexible schema
   - Partitioning-ready
   - Growth-accommodating

5. **Security**
   - No sensitive data in plain text
   - Audit trails
   - Proper access controls

---

## Entity-Relationship (ER) Diagram

### Text-based ER Representation

```
┌─────────────────────────────────────────────────────────────────┐
│                         CORE ENTITIES                            │
├─────────────────────────────────────────────────────────────────┤

┌──────────────┐
│    USERS     │  (Base table for all system users)
├──────────────┤
│ PK user_id   │
│ email        │ UNIQUE
│ password     │
│ first_name   │
│ last_name    │
│ role         │ {STUDENT, TEACHER, ADMIN}
│ status       │ {ACTIVE, INACTIVE, SUSPENDED}
└──────────────┘
      │
      │ 1:1 relationship
      ├─────────────────────┬─────────────────────┐
      │                     │                     │
      ▼                     ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   STUDENTS   │    │   TEACHERS   │    │    ADMINS    │
├──────────────┤    ├──────────────┤    ├──────────────┤
│ PK student_id│    │ PK teacher_id│    │ PK admin_id  │
│ FK user_id   │    │ FK user_id   │    │ FK user_id   │
│ enroll_num   │    │ employee_id  │    │ employee_id  │
│ cgpa         │    │ specialization    │ department   │
│ attendance   │    │ qualif       │    │ permissions  │
└──────────────┘    └──────────────┘    └──────────────┘

┌──────────────────────────────────────────────────────────────────┐

┌──────────────┐
│   COURSES    │  (Academic courses)
├──────────────┤
│ PK course_id │
│ course_code  │ UNIQUE
│ course_name  │
│ credits      │
│ academic_year│
│ semester     │
└──────────────┘
       │
       │ 1:N relationship
       ▼
┌──────────────┐        ┌──────────────┐
│   SUBJECTS   │        │ ENROLLMENTS  │
├──────────────┤        ├──────────────┤
│ PK subject_id│        │ PK enroll_id │
│ FK course_id │        │ FK student_id│
│ subject_name │        │ FK course_id │
│ chapter      │        │ FK teacher_id│
│ difficulty   │        │ total_marks  │
│ weightage    │        │ grade        │
└──────────────┘        │ status       │
                        └──────────────┘

┌──────────────────────────────────────────────────────────────────┐

┌──────────────┐
│ ASSESSMENTS  │  (Quizzes, assignments, exams)
├──────────────┤
│ PK assess_id │
│ FK course_id │
│ FK teacher_id│
│ FK subject_id│
│ assessment   │
│ type         │ {QUIZ, ASSIGNMENT, MID_EXAM, FINAL_EXAM}
│ total_marks  │
│ weightage    │
│ due_date     │
└──────────────┘
       │
       │ 1:N relationship
       ▼
┌─────────────────────────┐
│ ASSESSMENT_RESULTS      │
├─────────────────────────┤
│ PK result_id            │
│ FK student_id           │
│ FK assessment_id        │ UNIQUE(student, assessment)
│ obtained_marks          │
│ percentage              │
│ passed                  │
│ submission_date         │
│ feedback                │
└─────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐

┌──────────────┐
│  ATTENDANCE  │  (Student attendance tracking)
├──────────────┤
│ PK attend_id │
│ FK student_id│
│ FK course_id │ UNIQUE(student, course, date)
│ date         │
│ status       │ {PRESENT, ABSENT, LEAVE, EXCUSED}
│ remarks      │
└──────────────┘

┌─────────────────────────┐
│ LEARNING_ACTIVITY       │  (Learning resource access)
├─────────────────────────┤
│ PK activity_id          │
│ FK student_id           │
│ FK subject_id           │
│ activity_type           │ {VIDEO, DOCUMENT, QUIZ, ASSIGNMENT}
│ resource_name           │
│ time_spent_minutes      │
│ completion_status       │
└─────────────────────────┘

┌────────────────────────────┐
│ SUBJECT_PERFORMANCE        │  (Student performance per subject)
├────────────────────────────┤
│ PK performance_id          │
│ FK student_id              │
│ FK subject_id              │ UNIQUE(student, subject)
│ average_score              │
│ assignments_completed      │
│ total_study_hours          │
│ strength_level             │
│ learning_gaps              │
└────────────────────────────┘

┌─────────────────────────┐
│   RECOMMENDATIONS       │  (AI-generated recommendations)
├─────────────────────────┤
│ PK recommend_id         │
│ FK student_id           │
│ FK subject_id           │
│ recommendation_type     │ {STUDY_RESOURCE, PRACTICE, VIDEO, ...}
│ recommendation_text     │
│ priority_level          │ {LOW, MEDIUM, HIGH, URGENT}
│ created_at              │
│ viewed_at               │
└─────────────────────────┘

┌─────────────────────────────┐
│ PERFORMANCE_PREDICTIONS     │  (ML model predictions)
├─────────────────────────────┤
│ PK prediction_id            │
│ FK student_id               │
│ FK course_id                │
│ predicted_score             │
│ predicted_grade             │
│ confidence_score            │
│ risk_level                  │ {LOW, MEDIUM, HIGH}
│ model_version               │
│ features_used (JSON)        │
└─────────────────────────────┘

┌──────────────────────────┐
│  BLOCKCHAIN_RECORDS      │  (Blockchain verification)
├──────────────────────────┤
│ PK record_id             │
│ FK student_id            │
│ record_type              │ {TRANSCRIPT, CERTIFICATE, ...}
│ record_data (JSON)       │
│ data_hash                │ UNIQUE
│ blockchain_tx_hash       │
│ blockchain_status        │ {PENDING, VERIFIED, FAILED}
└──────────────────────────┘

┌──────────────────────┐
│  NOTIFICATIONS       │  (System notifications)
├──────────────────────┤
│ PK notification_id   │
│ FK user_id           │
│ title                │
│ message              │
│ notification_type    │ {INFO, WARNING, ERROR, ALERT}
│ is_read              │
│ created_at           │
└──────────────────────┘

┌──────────────────────┐
│    AUDIT_LOG         │  (System audit trail)
├──────────────────────┤
│ PK log_id            │
│ FK user_id           │
│ action               │
│ entity_type          │
│ entity_id            │
│ changes (JSON)       │
│ ip_address           │
│ created_at           │
└──────────────────────┘
```

---

## Table Definitions & Relationships

### 1. USERS Table

**Purpose**: Base table for all system users

**Schema**:
```sql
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
);
```

**Key Characteristics**:
- Base entity for authentication
- Supports role-based access
- Soft delete possible via status
- Audit fields (created_at, updated_at)

**Relationships**:
- 1:1 with STUDENTS
- 1:1 with TEACHERS
- 1:1 with ADMINS

---

### 2. STUDENTS Table

**Purpose**: Student-specific profile information

**Schema**:
```sql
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
);
```

**Relationships**:
- 1:1 with USERS (user_id)
- 1:N with ENROLLMENTS
- 1:N with ASSESSMENT_RESULTS
- 1:N with ATTENDANCE
- 1:N with LEARNING_ACTIVITY
- 1:N with SUBJECT_PERFORMANCE
- 1:N with RECOMMENDATIONS
- 1:N with PERFORMANCE_PREDICTIONS
- 1:N with BLOCKCHAIN_RECORDS

---

### 3. TEACHERS Table

**Purpose**: Teacher-specific information

**Schema**:
```sql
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
);
```

**Relationships**:
- 1:1 with USERS
- 1:N with ENROLLMENTS (as instructor)
- 1:N with ASSESSMENTS (as creator)
- 1:N with ASSESSMENT_RESULTS (as grader)
- 1:N with ATTENDANCE (as marker)

---

### 4. COURSES Table

**Purpose**: Academic courses offered

**Schema**:
```sql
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
);
```

**Relationships**:
- 1:N with SUBJECTS
- 1:N with ENROLLMENTS
- 1:N with ASSESSMENTS
- 1:N with ATTENDANCE

---

### 5. SUBJECTS Table

**Purpose**: Topics/chapters within courses

**Schema**:
```sql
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
);
```

**Relationships**:
- N:1 with COURSES
- 1:N with ASSESSMENTS
- 1:N with SUBJECT_PERFORMANCE
- 1:N with LEARNING_ACTIVITY
- 1:N with RECOMMENDATIONS

---

### 6. ENROLLMENTS Table

**Purpose**: Student course enrollments

**Schema**:
```sql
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
);
```

**Key Characteristics**:
- Junction table (junction between STUDENTS and COURSES)
- Prevents duplicate enrollments (UNIQUE constraint)
- Tracks enrollment lifecycle
- Stores course-specific grades

**Relationships**:
- N:1 with STUDENTS
- N:1 with COURSES
- N:1 with TEACHERS (optional)

---

### 7. ASSESSMENTS Table

**Purpose**: Quizzes, assignments, exams

**Schema**:
```sql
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
);
```

**Relationships**:
- N:1 with COURSES
- N:1 with TEACHERS
- N:1 with SUBJECTS
- 1:N with ASSESSMENT_RESULTS

---

### 8. ASSESSMENT_RESULTS Table

**Purpose**: Student performance on assessments

**Schema**:
```sql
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
);
```

**Key Characteristics**:
- Prevents duplicate results (UNIQUE constraint)
- Tracks grading history
- Supports feedback management

**Relationships**:
- N:1 with STUDENTS
- N:1 with ASSESSMENTS
- N:1 with TEACHERS (grader)

---

### 9. ATTENDANCE Table

**Purpose**: Student attendance tracking

**Schema**:
```sql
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
);
```

**Relationships**:
- N:1 with STUDENTS
- N:1 with COURSES
- N:1 with TEACHERS (marker)

---

### 10. LEARNING_ACTIVITY Table

**Purpose**: Student learning resource access logs

**Schema**:
```sql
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
);
```

**Relationships**:
- N:1 with STUDENTS
- N:1 with SUBJECTS

---

### 11. SUBJECT_PERFORMANCE Table

**Purpose**: Aggregate performance per subject

**Schema**:
```sql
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
);
```

**Key Characteristics**:
- Denormalized aggregate data for performance optimization
- JSON field for flexible gap storage
- Updated regularly from ASSESSMENT_RESULTS

---

### 12. RECOMMENDATIONS Table

**Purpose**: AI-generated personalized recommendations

**Schema**:
```sql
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
);
```

**Characteristics**:
- Dynamically generated by AI service
- Tracks engagement (viewed_at, acted_upon_at)
- Supports effectiveness measurement

---

### 13. PERFORMANCE_PREDICTIONS Table

**Purpose**: ML model predictions

**Schema**:
```sql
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
);
```

**Relationships**:
- N:1 with STUDENTS
- N:1 with COURSES

---

### 14. BLOCKCHAIN_RECORDS Table

**Purpose**: Blockchain verification data

**Schema**:
```sql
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
);
```

---

### 15. NOTIFICATIONS Table

**Purpose**: System notifications

**Schema**:
```sql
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
);
```

---

## Normalization Analysis

### Third Normal Form (3NF) Compliance

**Students Table**:
- ✅ All attributes depend solely on the primary key (student_id)
- ✅ No transitive dependencies
- ✅ Composite attributes handled appropriately

**Enrollments Table**:
- ✅ Junction table (handles N:M relationship)
- ✅ Minimal attributes (no derived data)
- ✅ No partial dependencies

**Assessment_Results Table**:
- ✅ Composite primary key not used (auto-increment ID used)
- ✅ Unique constraint prevents redundancy
- ✅ All non-key attributes functionally dependent on primary key

---

## Indexing Strategy

### Primary Indexes
- All tables have PRIMARY KEY on ID column
- `performance_id` (auto-increment)

### Foreign Key Indexes (Automatic)
- Foreign keys are automatically indexed by MySQL

### Performance Indexes

**User Queries**:
```sql
CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_role ON users(role);
```

**Student Queries**:
```sql
CREATE INDEX idx_enrollment_number ON students(enrollment_number);
CREATE INDEX idx_academic_year ON students(academic_year);
CREATE INDEX idx_cgpa ON students(cgpa);
CREATE INDEX idx_student_performance ON students(cgpa, total_attendance_percentage);
```

**Assessment Queries**:
```sql
CREATE INDEX idx_course_id ON assessments(course_id);
CREATE INDEX idx_assessment_type ON assessments(assessment_type);
CREATE INDEX idx_due_date ON assessments(due_date);
CREATE INDEX idx_assessment_subject ON assessments(subject_id, assessment_type);
```

**Attendance Analytics**:
```sql
CREATE INDEX idx_attendance_summary ON attendance(student_id, status, attendance_date);
```

**Enrollment Analytics**:
```sql
CREATE INDEX idx_enrollment_completion ON enrollments(student_id, completion_status, completion_date);
```

---

## Query Optimization Examples

### 1. Get Student Dashboard
```sql
-- Query to fetch comprehensive student dashboard
SELECT 
    s.student_id, s.enrollment_number, s.cgpa, s.total_attendance_percentage,
    COUNT(DISTINCT e.enrollment_id) as active_courses,
    AVG(ar.percentage) as average_assessment_score
FROM students s
LEFT JOIN enrollments e ON s.student_id = e.student_id AND e.completion_status = 'ACTIVE'
LEFT JOIN assessment_results ar ON s.student_id = ar.student_id
WHERE s.student_id = ?
GROUP BY s.student_id;

-- Uses indexes:
-- - PRIMARY KEY on students(student_id)
-- - FOREIGN KEY index on enrollments(student_id)
-- - FOREIGN KEY index on assessment_results(student_id)
```

### 2. Get At-Risk Students
```sql
-- Query to identify students at risk (HIGH risk level predictions)
SELECT DISTINCT
    s.student_id, s.enrollment_number, u.first_name, u.last_name,
    pp.predicted_score, pp.risk_level
FROM students s
JOIN users u ON s.user_id = u.user_id
JOIN performance_predictions pp ON s.student_id = pp.student_id
WHERE pp.risk_level = 'HIGH'
ORDER BY pp.prediction_date DESC;

-- Uses indexes:
-- - idx_risk_level on performance_predictions(risk_level)
-- - idx_prediction_date on performance_predictions(prediction_date)
```

### 3. Get Course Analytics
```sql
-- Query for class-wide performance
SELECT 
    c.course_id, c.course_name,
    COUNT(DISTINCT e.student_id) as total_students,
    AVG(ar.percentage) as average_percentage,
    SUM(CASE WHEN ar.passed = 1 THEN 1 ELSE 0 END) / COUNT(e.student_id) * 100 as pass_percentage
FROM courses c
LEFT JOIN enrollments e ON c.course_id = e.course_id
LEFT JOIN assessment_results ar ON e.student_id = ar.student_id
WHERE c.academic_year = ? AND c.semester = ?
GROUP BY c.course_id;

-- Uses indexes:
-- - idx_course_id on enrollments(course_id)
-- - PRIMARY KEY on courses
```

---

## Sample Data Summary

### Current Data Volume
- **Users**: 26 (1 admin, 5 teachers, 20 students)
- **Courses**: 5
- **Subjects**: 19
- **Enrollments**: 80 (20 students × 4 courses)
- **Assessments**: 9
- **Assessment Results**: 18
- **Attendance Records**: 10
- **Learning Activities**: 7
- **Subject Performance**: 8
- **Recommendations**: 6
- **Performance Predictions**: 7
- **Blockchain Records**: 0 (to be generated during Phase 5)

### Student Profile Distribution
- **High Performers** (CGPA > 8.5): 5 students
- **Average Performers** (7.0-8.5): 8 students
- **Struggling Students** (< 6.0): 3 students
- **Mixed Performance**: 4 students

---

## Data Retention Policy

| Table | Retention Period | Notes |
|-------|------------------|-------|
| users | Permanent | Soft delete via status |
| students | Permanent | Maintain for history |
| assessment_results | 7 years | Academic records retention |
| attendance | 5 years | After course completion |
| learning_activity | 2 years | For analytics |
| recommendations | 1 year | Purge old recommendations |
| blockchain_records | Permanent | Immutable records |
| audit_log | 2 years | For compliance |
| notifications | 6 months | Delete read, older than 6 months |

---

## Backup & Recovery

**Backup Strategy**:
- Daily incremental backups
- Weekly full backups
- Monthly archival backups
- Backup retention: 1 year

**Recovery Procedure**:
1. Restore from latest backup
2. Apply transaction logs if needed
3. Verify data integrity
4. Test application connectivity

---

## Security Measures

1. **Access Control**
   - Database user with minimal privileges
   - No direct access from frontend
   - API-based data access only

2. **Data Protection**
   - Passwords stored as bcrypt hash
   - Sensitive data not logged
   - Encrypted connections (SSL/TLS)

3. **Audit Trail**
   - All modifications logged in audit_log
   - User tracking via user_id
   - Timestamp on all operations

---

**Database Design Version**: 1.0  
**Last Updated**: August 2026  
**Phase**: Phase 1 Complete

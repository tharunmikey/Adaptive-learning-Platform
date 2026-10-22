-- ============================================================================
-- ADAPTIVE LEARNING PLATFORM - MYSQL WORKBENCH DEMONSTRATION QUERIES
-- Database: adaptive_learning_platform
-- ============================================================================

USE adaptive_learning_platform;

-- 1. VIEW ALL REGISTERED PLATFORM USERS (Students, Teachers, Admins)
SELECT 
    user_id,
    first_name,
    last_name,
    email,
    role,
    is_active,
    created_at
FROM users
ORDER BY user_id ASC;


-- 2. VIEW STUDENT ROSTER WITH CGPA AND ATTENDANCE PERCENTAGE
SELECT 
    s.student_id,
    CONCAT(u.first_name, ' ', u.last_name) AS student_name,
    u.email,
    s.enrollment_number,
    s.cgpa,
    s.total_attendance_percentage,
    s.academic_year
FROM students s
JOIN users u ON s.user_id = u.user_id
ORDER BY s.student_id ASC;


-- 3. VIEW ACADEMIC COURSES AND DEPARTMENTS
SELECT 
    course_id,
    course_code,
    course_name,
    credits,
    department
FROM courses
ORDER BY course_id ASC;


-- 4. VIEW LIVE ATTENDANCE REGISTER RECORDS (Teacher Roll Call Commits)
SELECT 
    a.attendance_id,
    CONCAT(u.first_name, ' ', u.last_name) AS student_name,
    c.course_code,
    c.course_name,
    a.attendance_date,
    a.status,
    a.remarks
FROM attendance a
JOIN users u ON a.student_id = u.user_id
JOIN courses c ON a.course_id = c.course_id
ORDER BY a.attendance_id DESC
LIMIT 15;


-- 5. VIEW CONTINUOUS ASSESSMENTS CREATED BY FACULTY
SELECT 
    assessment_id,
    assessment_code,
    title,
    assessment_type,
    total_marks,
    passing_marks,
    assessment_date
FROM assessments
ORDER BY assessment_id DESC
LIMIT 10;


-- 6. VIEW STUDENT ASSESSMENT GRADING RESULTS & PERFORMANCE
SELECT 
    ar.result_id,
    CONCAT(u.first_name, ' ', u.last_name) AS student_name,
    a.title AS assessment_title,
    ar.obtained_marks,
    a.total_marks,
    ar.grade,
    CASE WHEN ar.is_passed = 1 THEN 'PASSED' ELSE 'FAILED' END AS result_status
FROM assessment_results ar
JOIN users u ON ar.student_id = u.user_id
JOIN assessments a ON ar.assessment_id = a.assessment_id
ORDER BY ar.result_id DESC
LIMIT 15;


-- 7. COMPLETE 360-DEGREE STUDENT ACADEMIC SUMMARY
SELECT 
    u.user_id,
    CONCAT(u.first_name, ' ', u.last_name) AS student_name,
    s.enrollment_number,
    s.cgpa,
    COUNT(DISTINCT a.attendance_id) AS total_attendance_sessions,
    ROUND(AVG(CASE WHEN a.status = 'PRESENT' THEN 100 ELSE 0 END), 1) AS attendance_rate_pct,
    COUNT(DISTINCT ar.result_id) AS graded_assessments_count,
    ROUND(AVG(ar.obtained_marks), 1) AS avg_marks_obtained
FROM users u
JOIN students s ON u.user_id = s.user_id
LEFT JOIN attendance a ON u.user_id = a.student_id
LEFT JOIN assessment_results ar ON u.user_id = ar.student_id
GROUP BY u.user_id, s.enrollment_number, s.cgpa
ORDER BY s.cgpa DESC
LIMIT 10;

# Database Module - Adaptive Learning Platform

## Overview

This module contains the complete database schema and scripts for the Adaptive Learning Platform.

## Files

### schema.sql
Complete MySQL database schema with:
- 15 normalized tables
- Proper foreign keys and relationships
- Strategic indexing for performance
- Sample data for 26 users (1 admin, 5 teachers, 20 students)
- Audit trails and logging tables

### sample_data.sql (Generated in Phase 2)
Additional sample data for testing various scenarios

## Database Design

**Database Name**: `adaptive_learning_platform`  
**DBMS**: MySQL 8.0+  
**Normalization**: Third Normal Form (3NF)  
**Storage Engine**: InnoDB  

## Key Tables

### User Management
- `users` - All system users with roles
- `students` - Student profiles and metadata
- `teachers` - Teacher information
- `admins` - Admin profiles

### Academic Structure
- `courses` - Courses offered
- `subjects` - Topics/chapters
- `enrollments` - Student course enrollments

### Performance Tracking
- `assessments` - Quizzes, assignments, exams
- `assessment_results` - Student scores
- `attendance` - Attendance records
- `subject_performance` - Aggregate performance

### Analytics & AI
- `recommendations` - Personalized recommendations
- `performance_predictions` - ML predictions
- `learning_activity` - Learning resource access

### Infrastructure
- `blockchain_records` - Blockchain verification
- `notifications` - System notifications
- `audit_log` - Audit trail

## Setup Instructions

### 1. Create Database

```bash
mysql -u root -p < database/schema.sql
```

### 2. Verify Installation

```bash
mysql -u root -p adaptive_learning_platform
SHOW TABLES;
SELECT COUNT(*) FROM users;
```

### 3. Configure Backend Connection

Update `backend/src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/adaptive_learning_platform
    username: root
    password: your_password
    driver-class-name: com.mysql.cj.jdbc.Driver
```

## Data Volume

- Users: 26
- Students: 20
- Teachers: 5
- Courses: 5
- Subjects: 19
- Assessments: 9
- Assessment Results: 18
- Attendance Records: 10

## Performance

- Composite indexes on frequently queried columns
- Foreign key indexes for join operations
- Covering indexes for analytics queries

## Backup

Regular backups should be scheduled:
```bash
mysqldump -u root -p adaptive_learning_platform > backup.sql
```

## For More Details

See [DATABASE_DESIGN.md](../docs/DATABASE_DESIGN.md) for complete schema documentation.

**Status**: Phase 1 ✅ Complete

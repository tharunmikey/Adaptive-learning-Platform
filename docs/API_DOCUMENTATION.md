# REST API DOCUMENTATION - Adaptive Learning Platform

## API Overview

**Base URL**: `http://localhost:8080/api`  
**Authentication**: JWT Bearer Token in Authorization header  
**Response Format**: JSON  
**API Version**: 1.0  

---

## Authentication Endpoints

### 1. User Registration
```
POST /auth/register
```

**Description**: Register a new user (Student, Teacher, or Admin)

**Request Body**:
```json
{
  "email": "student@alp.edu",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+91-9876543210",
  "role": "STUDENT",
  "profileData": {
    "enrollmentNumber": "CSE/20/001",
    "dateOfBirth": "2003-05-15",
    "gender": "MALE"
  }
}
```

**Response** (200 OK):
```json
{
  "userId": 1,
  "email": "student@alp.edu",
  "firstName": "John",
  "lastName": "Doe",
  "role": "STUDENT",
  "createdAt": "2026-08-29T10:30:00Z",
  "message": "User registered successfully"
}
```

**Error Responses**:
- `400 Bad Request` - Invalid input or missing fields
- `409 Conflict` - Email already exists

---

### 2. User Login
```
POST /auth/login
```

**Description**: Authenticate user and get JWT tokens

**Request Body**:
```json
{
  "email": "student@alp.edu",
  "password": "SecurePassword123!"
}
```

**Response** (200 OK):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600,
  "tokenType": "Bearer",
  "user": {
    "userId": 1,
    "email": "student@alp.edu",
    "firstName": "John",
    "lastName": "Doe",
    "role": "STUDENT"
  }
}
```

**Error Responses**:
- `401 Unauthorized` - Invalid credentials
- `400 Bad Request` - Missing email or password

---

### 3. Refresh Token
```
POST /auth/refresh
```

**Description**: Refresh expired access token using refresh token

**Request Headers**:
```
Authorization: Bearer {refreshToken}
```

**Response** (200 OK):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600,
  "tokenType": "Bearer"
}
```

**Error Responses**:
- `401 Unauthorized` - Invalid or expired refresh token

---

### 4. Logout
```
POST /auth/logout
```

**Description**: Logout user and invalidate tokens

**Request Headers**:
```
Authorization: Bearer {accessToken}
```

**Response** (200 OK):
```json
{
  "message": "Logged out successfully"
}
```

---

## Student Endpoints

### 1. Get Student Profile
```
GET /students/{studentId}
```

**Description**: Get detailed student profile information

**Path Parameters**:
- `studentId` (integer, required) - Student ID

**Request Headers**:
```
Authorization: Bearer {accessToken}
```

**Response** (200 OK):
```json
{
  "studentId": 1,
  "userId": 7,
  "enrollmentNumber": "CSE/20/001",
  "firstName": "Aarav",
  "lastName": "Kumar",
  "email": "student001@alp.edu",
  "dateOfBirth": "2003-05-15",
  "gender": "MALE",
  "address": "123 Main St",
  "city": "Bangalore",
  "cgpa": 9.2,
  "totalAttendancePercentage": 95,
  "academicYear": 3,
  "createdAt": "2024-01-15T08:00:00Z",
  "updatedAt": "2026-08-29T14:30:00Z"
}
```

---

### 2. Get Student Dashboard
```
GET /students/{studentId}/dashboard
```

**Description**: Get comprehensive dashboard data for student

**Response** (200 OK):
```json
{
  "student": {
    "studentId": 1,
    "firstName": "Aarav",
    "lastName": "Kumar",
    "enrollmentNumber": "CSE/20/001",
    "cgpa": 9.2,
    "totalAttendancePercentage": 95
  },
  "enrolledCourses": [
    {
      "enrollmentId": 1,
      "courseId": 1,
      "courseName": "Data Structures",
      "courseCode": "CS301",
      "internalMarks": 45,
      "completionStatus": "ACTIVE",
      "grade": "A+"
    }
  ],
  "recentAssessments": [
    {
      "assessmentId": 1,
      "assessmentName": "Quiz 1 - Arrays",
      "assessmentType": "QUIZ",
      "obtainedMarks": 9,
      "totalMarks": 10,
      "percentage": 90,
      "submissionDate": "2026-08-28T15:00:00Z"
    }
  ],
  "attendancePercentage": 95,
  "performancePrediction": {
    "predictedScore": 92,
    "predictedGrade": "A+",
    "riskLevel": "LOW",
    "confidenceScore": 95
  },
  "strongSubjects": ["Data Structures", "React Basics"],
  "weakSubjects": [],
  "recommendations": [
    {
      "recommendationId": 1,
      "subject": "Advanced Topics",
      "recommendationType": "REVISION_NOTE",
      "text": "Review advanced array algorithms",
      "priorityLevel": "LOW"
    }
  ]
}
```

---

### 3. Get Performance Analytics
```
GET /students/{studentId}/performance
```

**Description**: Get detailed performance analytics for student

**Query Parameters**:
- `courseId` (optional) - Filter by course
- `subjectId` (optional) - Filter by subject
- `fromDate` (optional) - Start date (YYYY-MM-DD)
- `toDate` (optional) - End date (YYYY-MM-DD)

**Response** (200 OK):
```json
{
  "studentId": 1,
  "overallCgpa": 9.2,
  "coursePerformance": [
    {
      "courseId": 1,
      "courseName": "Data Structures",
      "enrollmentId": 1,
      "internalMarks": 45,
      "externalMarks": 0,
      "totalMarks": 45,
      "grade": "A+",
      "completionStatus": "ACTIVE"
    }
  ],
  "subjectPerformance": [
    {
      "subjectPerformanceId": 1,
      "subjectId": 1,
      "subjectName": "Arrays and Lists",
      "averageScore": 88,
      "completedAssignments": 2,
      "totalAssignments": 2,
      "strengthLevel": "EXCELLENT",
      "lastAssessmentScore": 90
    }
  ],
  "assessmentPerformance": {
    "totalAssessments": 3,
    "completedAssessments": 3,
    "averagePercentage": 90.67,
    "passedAssessments": 3,
    "failedAssessments": 0
  },
  "trendAnalysis": {
    "performanceTrend": "IMPROVING",
    "previousSemesterCgpa": 9.0,
    "currentSemesterCgpa": 9.2,
    "improvement": 0.2
  }
}
```

---

### 4. Get Attendance Records
```
GET /students/{studentId}/attendance
```

**Description**: Get attendance records for student

**Query Parameters**:
- `courseId` (optional) - Filter by course
- `fromDate` (optional) - Start date
- `toDate` (optional) - End date

**Response** (200 OK):
```json
{
  "studentId": 1,
  "overallAttendancePercentage": 95,
  "courseAttendance": [
    {
      "courseId": 1,
      "courseName": "Data Structures",
      "totalClasses": 20,
      "presentClasses": 19,
      "absentClasses": 1,
      "leaveClasses": 0,
      "attendancePercentage": 95
    }
  ],
  "attendanceHistory": [
    {
      "attendanceId": 1,
      "courseId": 1,
      "attendanceDate": "2026-08-29",
      "status": "PRESENT",
      "remarks": ""
    }
  ],
  "summary": {
    "totalPresent": 95,
    "totalAbsent": 5,
    "totalLeave": 0,
    "totalClasses": 100
  }
}
```

---

### 5. Get Personalized Recommendations
```
GET /students/{studentId}/recommendations
```

**Description**: Get AI-generated personalized learning recommendations

**Query Parameters**:
- `priorityLevel` (optional) - Filter: LOW, MEDIUM, HIGH, URGENT
- `limit` (optional, default: 10) - Number of recommendations

**Response** (200 OK):
```json
{
  "studentId": 1,
  "totalRecommendations": 3,
  "recommendations": [
    {
      "recommendationId": 1,
      "subjectId": 1,
      "subjectName": "Arrays and Lists",
      "recommendationType": "REVISION_NOTE",
      "text": "Review advanced array algorithms for better optimization",
      "resourceUrl": "https://resources.alp.edu/advanced-arrays",
      "priorityLevel": "LOW",
      "reason": "Strong performance, suggest optimization techniques",
      "createdAt": "2026-08-29T10:00:00Z",
      "viewedAt": null,
      "actsUponAt": null
    },
    {
      "recommendationId": 2,
      "subjectId": 2,
      "subjectName": "Stacks and Queues",
      "recommendationType": "VIDEO_TUTORIAL",
      "text": "Watch: Queue Implementation with Real-world Applications",
      "resourceUrl": "https://videos.alp.edu/queue-tutorial",
      "priorityLevel": "MEDIUM",
      "reason": "Good performance, explore advanced use cases",
      "createdAt": "2026-08-28T14:30:00Z",
      "viewedAt": null,
      "actsUponAt": null
    }
  ],
  "generatedAt": "2026-08-29T15:00:00Z",
  "nextGenerationScheduled": "2026-09-05T15:00:00Z"
}
```

---

### 6. Get Performance Predictions
```
GET /students/{studentId}/predictions
```

**Description**: Get ML-based performance predictions

**Query Parameters**:
- `courseId` (optional) - Get prediction for specific course

**Response** (200 OK):
```json
{
  "studentId": 1,
  "predictions": [
    {
      "predictionId": 1,
      "studentId": 1,
      "courseId": 1,
      "courseName": "Data Structures",
      "predictedScore": 92,
      "predictedGrade": "A+",
      "confidenceScore": 95,
      "riskLevel": "LOW",
      "recommendedAction": "Maintain current study pattern and explore advanced topics",
      "modelVersion": "v1.0",
      "predictionDate": "2026-08-29T10:00:00Z",
      "featuresUsed": {
        "attendancePercentage": 95,
        "previousMarks": 90,
        "assignmentScores": 88,
        "quizScores": 89,
        "examMarks": 0,
        "studyHours": 25,
        "learningActivityCount": 15,
        "previousSemesterPerformance": 9.0
      }
    }
  ],
  "summary": {
    "averageRiskLevel": "LOW",
    "atRiskCourses": [],
    "excellentPerformanceCourses": ["Data Structures"]
  }
}
```

---

## Teacher Endpoints

### 1. Get Assigned Students
```
GET /teachers/{teacherId}/students
```

**Description**: Get list of students assigned to teacher

**Response** (200 OK):
```json
{
  "teacherId": 1,
  "totalStudents": 40,
  "students": [
    {
      "studentId": 1,
      "enrollmentNumber": "CSE/20/001",
      "firstName": "Aarav",
      "lastName": "Kumar",
      "email": "student001@alp.edu",
      "cgpa": 9.2,
      "attendancePercentage": 95,
      "riskLevel": "LOW",
      "enrollmentCount": 4
    }
  ],
  "filterOptions": {
    "courseId": 1,
    "semester": 1,
    "academicYear": 3
  }
}
```

---

### 2. Get Student Performance Analysis
```
GET /teachers/{teacherId}/students/{studentId}/analysis
```

**Description**: Get detailed performance analysis of a specific student

**Response** (200 OK):
```json
{
  "studentId": 1,
  "firstName": "Aarav",
  "lastName": "Kumar",
  "enrollmentNumber": "CSE/20/001",
  "overallPerformance": {
    "cgpa": 9.2,
    "attendancePercentage": 95,
    "assessmentAverage": 90.67,
    "performanceTrend": "IMPROVING"
  },
  "courseSpecificPerformance": [
    {
      "courseId": 1,
      "courseName": "Data Structures",
      "internalMarks": 45,
      "totalMarks": 50,
      "percentage": 90,
      "grade": "A+",
      "assessmentPerformance": {
        "quizAverage": 90,
        "assignmentAverage": 88,
        "examMarks": null
      }
    }
  ],
  "attendanceDetails": {
    "totalClasses": 20,
    "presentClasses": 19,
    "absentClasses": 1,
    "leaveClasses": 0,
    "attendancePercentage": 95
  },
  "predictions": {
    "predictedScore": 92,
    "predictedGrade": "A+",
    "riskLevel": "LOW",
    "confidenceScore": 95
  },
  "recommendations": []
}
```

---

### 3. Create Assessment
```
POST /teachers/{teacherId}/assessments
```

**Description**: Create a new assessment (quiz, assignment, exam)

**Request Body**:
```json
{
  "courseId": 1,
  "subjectId": 1,
  "assessmentName": "Quiz 2 - Linked Lists",
  "assessmentType": "QUIZ",
  "description": "Quiz on Linked List implementation and traversal",
  "totalMarks": 10,
  "passingMarks": 5,
  "weightage": 5,
  "dueDate": "2026-09-05T23:59:00Z",
  "instructions": "Complete within 30 minutes. No external resources allowed."
}
```

**Response** (201 Created):
```json
{
  "assessmentId": 5,
  "courseId": 1,
  "subjectId": 1,
  "assessmentName": "Quiz 2 - Linked Lists",
  "assessmentType": "QUIZ",
  "totalMarks": 10,
  "weightage": 5,
  "dueDate": "2026-09-05T23:59:00Z",
  "createdDate": "2026-08-29T15:00:00Z",
  "isActive": true,
  "createdBy": 1
}
```

---

### 4. Grade Assessment
```
POST /teachers/{teacherId}/assessments/{assessmentId}/grade
```

**Description**: Submit grades for an assessment

**Request Body**:
```json
{
  "grades": [
    {
      "studentId": 1,
      "obtainedMarks": 9,
      "feedback": "Excellent work! Well done."
    },
    {
      "studentId": 2,
      "obtainedMarks": 8,
      "feedback": "Good attempt. Review sorting concepts."
    }
  ]
}
```

**Response** (200 OK):
```json
{
  "assessmentId": 5,
  "totalStudents": 20,
  "gradedStudents": 2,
  "avgMarks": 8.5,
  "passPercentage": 100,
  "message": "Grades submitted successfully"
}
```

---

### 5. Record Attendance
```
POST /teachers/{teacherId}/attendance
```

**Description**: Record attendance for a class

**Request Body**:
```json
{
  "courseId": 1,
  "attendanceDate": "2026-08-29",
  "records": [
    {
      "studentId": 1,
      "status": "PRESENT"
    },
    {
      "studentId": 2,
      "status": "ABSENT",
      "remarks": "No leave notification"
    },
    {
      "studentId": 3,
      "status": "LEAVE",
      "remarks": "Medical leave approved"
    }
  ]
}
```

**Response** (200 OK):
```json
{
  "courseId": 1,
  "attendanceDate": "2026-08-29",
  "totalRecords": 3,
  "recordedAt": "2026-08-29T16:30:00Z",
  "message": "Attendance recorded successfully"
}
```

---

### 6. Get Class Analytics
```
GET /teachers/{teacherId}/courses/{courseId}/analytics
```

**Description**: Get comprehensive class analytics

**Response** (200 OK):
```json
{
  "courseId": 1,
  "courseName": "Data Structures",
  "teacherId": 1,
  "classStats": {
    "totalStudents": 20,
    "averagePercentage": 82.5,
    "highestScore": 94,
    "lowestScore": 35,
    "passPercentage": 85
  },
  "subjectWisePerformance": [
    {
      "subjectId": 1,
      "subjectName": "Arrays and Lists",
      "averageScore": 85,
      "completedAssignments": 18,
      "totalAssignments": 20
    }
  ],
  "assessmentPerformance": [
    {
      "assessmentId": 1,
      "assessmentName": "Quiz 1 - Arrays",
      "averageScore": 85,
      "passPercentage": 90,
      "averageTimeSpent": 25
    }
  ],
  "attendanceStats": {
    "averageAttendance": 85,
    "regularStudents": 16,
    "irregularStudents": 4
  },
  "atRiskStudents": [
    {
      "studentId": 8,
      "enrollmentNumber": "CSE/20/008",
      "firstName": "Fahim",
      "lastName": "Khan",
      "currentPercentage": 42,
      "riskLevel": "HIGH",
      "predictedScore": 38,
      "recommendation": "Requires tutoring and additional support"
    }
  ]
}
```

---

## AI/ML Endpoints

### 1. Predict Student Performance
```
POST /ai/predict
```

**Description**: Generate performance prediction for a student

**Request Body**:
```json
{
  "studentId": 1,
  "courseId": 1,
  "modelVersion": "v1.0"
}
```

**Response** (200 OK):
```json
{
  "predictionId": 1,
  "studentId": 1,
  "courseId": 1,
  "predictedScore": 92,
  "predictedGrade": "A+",
  "confidenceScore": 95,
  "riskLevel": "LOW",
  "recommendation": "Maintain current study pattern and explore advanced topics",
  "modelVersion": "v1.0",
  "predictionDate": "2026-08-29T15:00:00Z",
  "featuresUsed": {
    "attendancePercentage": 95,
    "previousMarks": 90,
    "assignmentScores": 88,
    "quizScores": 89
  }
}
```

---

### 2. Generate Recommendations
```
POST /ai/recommendations/{studentId}
```

**Description**: Generate personalized learning recommendations

**Request Body**:
```json
{
  "courseId": 1,
  "analysisType": "WEAK_SUBJECTS"
}
```

**Response** (200 OK):
```json
{
  "studentId": 1,
  "generatedAt": "2026-08-29T15:00:00Z",
  "recommendations": [
    {
      "subjectId": 1,
      "subjectName": "Arrays and Lists",
      "recommendationType": "REVISION_NOTE",
      "text": "Review advanced array algorithms",
      "priorityLevel": "LOW",
      "reason": "Strong performance, suggest optimization"
    }
  ],
  "totalRecommendations": 1
}
```

---

### 3. Analyze Learning Gaps
```
GET /ai/students/{studentId}/learning-gaps
```

**Description**: Identify learning gaps for a student

**Response** (200 OK):
```json
{
  "studentId": 1,
  "analysisDate": "2026-08-29T15:00:00Z",
  "learningGaps": {
    "weakSubjects": [],
    "areasNeedingImprovement": [],
    "missingConcepts": []
  },
  "strongAreas": [
    "Arrays and Lists",
    "Basic Algorithms"
  ],
  "recommendations": []
}
```

---

## Blockchain Endpoints

### 1. Store Record on Blockchain
```
POST /blockchain/records
```

**Description**: Store academic record on blockchain for verification

**Request Body**:
```json
{
  "studentId": 1,
  "recordType": "TRANSCRIPT",
  "recordData": {
    "academicYear": 3,
    "semester": 1,
    "cgpa": 9.2,
    "courses": [
      {
        "courseCode": "CS301",
        "courseName": "Data Structures",
        "grade": "A+"
      }
    ]
  }
}
```

**Response** (201 Created):
```json
{
  "recordId": 1,
  "studentId": 1,
  "recordType": "TRANSCRIPT",
  "dataHash": "sha256_hash_of_record",
  "blockchainTransactionHash": "0x1234567890abcdef...",
  "blockchainStatus": "PENDING",
  "createdAt": "2026-08-29T15:00:00Z",
  "verificationUrl": "https://alp.edu/verify/1"
}
```

---

### 2. Verify Blockchain Record
```
GET /blockchain/verify/{recordId}
```

**Description**: Verify record integrity using blockchain

**Response** (200 OK):
```json
{
  "recordId": 1,
  "studentId": 1,
  "recordType": "TRANSCRIPT",
  "verificationStatus": "VERIFIED",
  "originalHash": "sha256_hash_from_db",
  "blockchainHash": "sha256_hash_from_blockchain",
  "hashMatch": true,
  "verificationMessage": "Record Verified - No tampering detected",
  "blockchainTransactionHash": "0x1234567890abcdef...",
  "verificationTimestamp": "2026-08-29T15:05:00Z"
}
```

---

### 3. Get Blockchain Verification History
```
GET /blockchain/records/{studentId}/history
```

**Description**: Get all blockchain records for a student

**Response** (200 OK):
```json
{
  "studentId": 1,
  "totalRecords": 3,
  "records": [
    {
      "recordId": 1,
      "recordType": "TRANSCRIPT",
      "createdAt": "2026-08-29T15:00:00Z",
      "blockchainStatus": "VERIFIED",
      "blockchainTransactionHash": "0x1234567890abcdef..."
    }
  ]
}
```

---

## Admin Endpoints

### 1. Manage Users
```
GET /admin/users
POST /admin/users
PUT /admin/users/{userId}
DELETE /admin/users/{userId}
```

---

### 2. System Analytics
```
GET /admin/analytics
```

**Response**:
```json
{
  "systemStats": {
    "totalUsers": 26,
    "totalStudents": 20,
    "totalTeachers": 5,
    "totalAdmins": 1
  },
  "academicStats": {
    "totalCourses": 5,
    "totalSubjects": 19,
    "totalAssessments": 9,
    "totalEnrollments": 80
  },
  "performanceStats": {
    "averageCgpa": 7.4,
    "averageAttendance": 82,
    "passPercentage": 85,
    "atRiskStudents": 3
  },
  "blockchainStats": {
    "totalRecords": 15,
    "verifiedRecords": 15,
    "failedRecords": 0
  }
}
```

---

## Global Response Format

### Success Response (200, 201)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  },
  "timestamp": "2026-08-29T15:00:00Z"
}
```

### Error Response (400, 401, 403, 404, 500)
```json
{
  "success": false,
  "error": {
    "code": "INVALID_INPUT",
    "message": "Email already exists",
    "details": []
  },
  "timestamp": "2026-08-29T15:00:00Z"
}
```

---

## Authentication Header

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 500 | Internal Server Error |

---

## Rate Limiting

- **Default**: 100 requests per minute per IP
- **Authentication**: 5 requests per minute for login endpoint
- **Bulk Operations**: 10 requests per minute

---

**API Version**: 1.0  
**Last Updated**: August 2026  
**Document Status**: Complete for Phase 1

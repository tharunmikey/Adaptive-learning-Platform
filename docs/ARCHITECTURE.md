# SYSTEM ARCHITECTURE - Adaptive Learning Platform

## High-Level Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         PRESENTATION LAYER (Frontend)                        │
├──────────────────────────┬─────────────────────────┬──────────────────────────┤
│                          │                         │                          │
│    React Web Dashboard   │  Flutter Mobile App     │   Admin Web Portal      │
│  ┌────────────────────┐  │ ┌───────────────────┐  │  ┌────────────────────┐ │
│  │ Student Dashboard  │  │ │ Mobile Login      │  │  │ User Management    │ │
│  │ Teacher Dashboard  │  │ │ Mobile Dashboard  │  │  │ Analytics Dashboard │ │
│  │ Admin Dashboard    │  │ │ Mobile Profile    │  │  │ System Management   │ │
│  └────────────────────┘  │ └───────────────────┘  │  └────────────────────┘ │
│                          │                         │                          │
└──────────┬───────────────┴────────────┬────────────┴──────────┬───────────────┘
           │                            │                       │
           └────────────────────────────┼───────────────────────┘
                                        │
┌───────────────────────────────────────▼────────────────────────────────────────┐
│                        API GATEWAY & AUTHENTICATION LAYER                      │
│                      Spring Boot REST API (Port 8080)                          │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │         JWT Authentication & Token Management                           │  │
│  │  - Token Generation & Validation                                        │  │
│  │  - Refresh Token Management                                            │  │
│  │  - Role-Based Access Control (RBAC)                                    │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │         REST API Endpoints (Organized by Domain)                        │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │  │
│  │  │ Auth APIs   │  │ User APIs   │  │ Assessment  │  │ Analytics   │   │  │
│  │  │             │  │             │  │ APIs        │  │ APIs        │   │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘   │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │  │
│  │  │ Course APIs │  │ Attendance  │  │ ML/AI APIs  │  │ Blockchain  │   │  │
│  │  │             │  │ APIs        │  │             │  │ APIs        │   │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘   │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
│                                                                                 │
└────┬──────────────────┬──────────────────┬────────────────────┬───────────────┘
     │                  │                  │                    │
     │                  │                  │                    │
┌────▼──────┐  ┌────────▼────────┐  ┌─────▼─────┐  ┌──────────▼────────┐
│   MySQL    │  │  Python AI/ML   │  │ Blockchain│  │   File Storage    │
│  Database  │  │  Service        │  │  Service  │  │  (Learning Res.)  │
│            │  │  (FastAPI)      │  │ (Hardhat) │  │                   │
│ ┌────────┐ │  │ ┌──────────────┐│  │┌─────────┐│  │ ┌──────────────┐  │
│ │ Users  │ │  │ │ML Models     ││  ││Smart    ││  │ │Videos        │  │
│ │Students│ │  │ │Predictions   ││  ││Contracts││  │ │Documents     │  │
│ │Teachers│ │  │ │Recomm Engine ││  ││Record   ││  │ │PDFs          │  │
│ │Courses │ │  │ │Learning Gaps ││  ││Verif    ││  │ │Resources     │  │
│ │Results │ │  │ └──────────────┘│  │└─────────┘│  │ └──────────────┘  │
│ │Etc.    │ │  │                  │  │           │  │                   │
│ └────────┘ │  │                  │  │           │  │                   │
└────────────┘  └──────────────────┘  └───────────┘  └───────────────────┘
```

---

## Layered Architecture Explanation

### 1. **Presentation Layer**

#### Web Frontend (React.js)
- **Technology**: React.js, Redux, React Router, Axios
- **Responsibilities**:
  - Student dashboard (performance, recommendations, predictions)
  - Teacher dashboard (student analytics, assessment management)
  - Admin dashboard (user management, system analytics)
  - User authentication (login/register)
  - Real-time notifications

#### Mobile Frontend (Flutter)
- **Technology**: Flutter, Dart, Provider/Riverpod
- **Responsibilities**:
  - Mobile-optimized student dashboard
  - On-the-go access to performance data
  - Push notifications
  - Offline-first caching

#### Characteristics
- Responsive design supporting desktop and mobile
- Consistent UI/UX across platforms
- Client-side routing and state management
- API-driven (no hardcoded data)

---

### 2. **API Gateway & Authentication Layer**

#### Spring Boot REST API
- **Technology**: Spring Boot, Spring Web, Spring Security
- **Port**: 8080
- **Responsibilities**:
  - All business logic
  - Request routing and handling
  - Authentication and authorization
  - Input validation and error handling
  - Response formatting

#### JWT Authentication
- Token-based stateless authentication
- Access token + Refresh token mechanism
- Role-based access control (RBAC)
- Token expiration and refresh handling

#### REST Endpoints Organization
```
/api/auth/              → Authentication endpoints
/api/users/             → User management
/api/students/          → Student operations
/api/teachers/          → Teacher operations
/api/courses/           → Course management
/api/assessments/       → Assessment management
/api/attendance/        → Attendance tracking
/api/performance/       → Performance analytics
/api/ai/                → AI/ML predictions & recommendations
/api/blockchain/        → Blockchain verification
/api/admin/             → Administrative operations
/api/notifications/     → Notifications
```

---

### 3. **Business Logic Layer**

#### Spring Boot Service Classes
```
Controllers
    ↓
Services (Business Logic)
    ↓
Repository (Data Access)
    ↓
Entity Models
```

**Service Layer Components**:
- `UserService` - User management and authentication
- `StudentService` - Student profile and performance
- `TeacherService` - Teacher operations
- `CourseService` - Course management
- `AssessmentService` - Assessments and grading
- `AttendanceService` - Attendance tracking
- `AnalyticsService` - Performance analytics
- `RecommendationService` - Recommendation generation (calls AI service)
- `PredictionService` - Performance prediction (calls AI service)
- `BlockchainService` - Blockchain integration

---

### 4. **Data Access Layer**

#### Spring Data JPA
- Object-Relational Mapping (ORM)
- Automatic query generation
- Transaction management
- Repository pattern implementation

**Repository Interfaces**:
- `UserRepository`
- `StudentRepository`
- `TeacherRepository`
- `CourseRepository`
- `SubjectRepository`
- `EnrollmentRepository`
- `AssessmentRepository`
- `AssessmentResultRepository`
- `AttendanceRepository`
- `LearningActivityRepository`
- `SubjectPerformanceRepository`
- `RecommendationRepository`
- `PerformancePredictionRepository`
- `BlockchainRecordRepository`

---

### 5. **External Services Layer**

#### Python AI/ML Service
- **Technology**: Python, FastAPI, Scikit-learn, TensorFlow
- **Port**: 8000
- **Responsibilities**:
  - Student performance prediction
  - Learning gap analysis
  - Recommendation generation
  - Feature engineering from student data
- **Communication**: REST APIs via HTTP

#### Blockchain Service
- **Technology**: Hardhat, Solidity, Ethereum
- **Network**: Local testnet (Hardhat)
- **Responsibilities**:
  - Smart contract deployment
  - Record verification
  - Hash storage and retrieval
  - Transaction management
- **Communication**: Web3.js/ethers.js via JSON-RPC

---

### 6. **Data Persistence Layer**

#### MySQL Database (Port 3306)
**Database Design Principles**:
- Normalized relational schema
- ACID compliance
- Referential integrity
- Proper indexing for performance
- Audit trail capability

**Core Tables**:
1. **User Management**
   - `users` (base table)
   - `students`
   - `teachers`
   - `admins`

2. **Academic Structure**
   - `courses`
   - `subjects`
   - `enrollments`

3. **Assessment & Performance**
   - `assessments`
   - `assessment_results`
   - `subject_performance`

4. **Engagement & Progress**
   - `attendance`
   - `learning_activity`

5. **Analytics & AI**
   - `recommendations`
   - `performance_predictions`

6. **Blockchain & Audit**
   - `blockchain_records`
   - `audit_log`

7. **System**
   - `notifications`

---

### 7. **Cross-Cutting Concerns**

#### Security
```
┌─────────────────────────────────────────┐
│  Spring Security Filter Chain          │
├─────────────────────────────────────────┤
│ 1. CORS Filter                          │
│ 2. JWT Authentication Filter            │
│ 3. Authorization Filter (RBAC)         │
│ 4. Input Validation                     │
│ 5. Rate Limiting                        │
└─────────────────────────────────────────┘
```

#### Error Handling
- Global exception handler
- Meaningful error messages
- Proper HTTP status codes
- Error logging

#### Logging
- Request/Response logging
- Error logging
- Audit trail logging
- Performance monitoring

#### Caching
- Redis (optional) for session caching
- Database query result caching
- API response caching

---

## Data Flow Diagrams

### Authentication Flow
```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │ POST /api/auth/login
       │ {email, password}
       ▼
┌──────────────────────────┐
│  Spring Boot Controller  │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│   UserService            │
│ - Verify credentials     │
│ - Check role             │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  UserRepository          │
│  (Query MySQL)           │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│   MySQL Database         │
└──────────┬───────────────┘
           │ (User data + role)
           ▼
┌──────────────────────────┐
│   JWT Token Generation   │
│  (Access + Refresh)      │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  Return JWT Tokens       │
│  + User Info             │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  Client (Store token)    │
│  Use in future requests  │
└──────────────────────────┘
```

### Student Performance Prediction Flow
```
┌──────────────┐
│  Frontend    │
│  Dashboard   │
└──────┬───────┘
       │ GET /api/ai/predict/{studentId}
       ▼
┌────────────────────┐
│  Spring Boot API   │
└──────┬─────────────┘
       │
       ▼
┌────────────────────┐
│  Analytics Service │
│ (Gather features)  │
└──────┬─────────────┘
       │
       ▼
┌────────────────────┐
│  MySQL Database    │
│ (Student data)     │
└──────┬─────────────┘
       │ (attendance, marks, activities)
       ▼
┌─────────────────────────────┐
│  Feature Engineering        │
│ (Normalize & prepare data)  │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│  REST call to AI Service    │
│  POST /predict              │
│  {features, model_version}  │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│  Python FastAPI Service     │
│ - Load ML model             │
│ - Generate prediction       │
│ - Calculate confidence      │
│ - Assign risk level         │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│  Return Prediction          │
│  {score, grade, risk_level} │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│  Save to Database           │
│  performance_predictions    │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│  Return to Frontend         │
│  Display to User            │
└─────────────────────────────┘
```

### Blockchain Record Verification Flow
```
┌──────────────┐
│  Frontend    │
│  (Verify)    │
└──────┬───────┘
       │ POST /api/blockchain/record
       │ {student_id, record_type}
       ▼
┌────────────────────┐
│  Spring Boot API   │
└──────┬─────────────┘
       │
       ├─────────────────────┐
       │                     │
       ▼                     ▼
┌──────────────┐      ┌──────────────────┐
│ Get from DB  │      │ Generate SHA256  │
│ (Record)     │      │ Hash of data     │
└──────┬───────┘      └────────┬─────────┘
       │                       │
       └───────────┬───────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │ Call Blockchain Svc  │
        │ POST /store-hash     │
        │ {hash, record_id}    │
        └──────┬───────────────┘
               │
               ▼
        ┌──────────────────────┐
        │ Hardhat Local Node   │
        │ Deploy/Update Smart  │
        │ Contract (if needed) │
        └──────┬───────────────┘
               │
               ▼
        ┌──────────────────────┐
        │ Store Hash on Chain  │
        │ (Transaction)        │
        └──────┬───────────────┘
               │
               ▼
        ┌──────────────────────┐
        │ Return TX Hash       │
        └──────┬───────────────┘
               │
               ▼
        ┌──────────────────────────┐
        │ Save TX Hash in Database │
        │ blockchain_records       │
        └──────┬───────────────────┘
               │
               ▼
        ┌──────────────────────────┐
        │ Return Success Response  │
        │ + Verification Link      │
        └──────────────────────────┘
```

---

## Module Interaction Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                            │
│  (React Web | Flutter Mobile | Admin Portal)                     │
└────┬────────────────────────────────┬────────────────────────────┘
     │ All requests                   │
     ▼                                ▼
┌─────────────────────────────────────────────────────────────────┐
│          SPRING BOOT REST API (Controllers)                      │
├─────────────────────────────────────────────────────────────────┤
│ AuthController | UserController | StudentController | ...       │
└────┬────────────────────────────────┬────────────────────────────┘
     │                                │
     ▼                                ▼
┌──────────────────────────┐    ┌──────────────────────────┐
│  SERVICE LAYER           │    │  SECURITY LAYER          │
│ (Business Logic)         │    │ (JWT, RBAC, Validation) │
├──────────────────────────┤    ├──────────────────────────┤
│ - UserService            │    │ - JwtProvider            │
│ - StudentService         │    │ - SecurityConfig         │
│ - AssessmentService      │    │ - AuthService            │
│ - AnalyticsService       │    │ - RoleValidator          │
│ - RecommendationService  │    │                          │
│ - PredictionService      │◄───┤                          │
│ - BlockchainService      │    │                          │
└────┬─────────────────────┘    └──────────────────────────┘
     │ Calls
     ▼
┌──────────────────────────────────────────────────────────────────┐
│           REPOSITORY LAYER (Data Access)                         │
├──────────────────────────────────────────────────────────────────┤
│  UserRepository | StudentRepository | AssessmentRepository | ... │
└────┬─────────────────────────────────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────────────────────────────────┐
│                   ENTITY LAYER (Models)                          │
├──────────────────────────────────────────────────────────────────┤
│ User | Student | Teacher | Course | Assessment | ...            │
└────┬─────────────────────────────────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────────────────────────────────┐
│                  MySQL DATABASE                                  │
├──────────────────────────────────────────────────────────────────┤
│ (All student, teacher, course, assessment data)                  │
└──────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│  EXTERNAL SERVICE CALLS (From Service Layer)                     │
├───────────────────────┬──────────────────────┬────────────────────┤
│                       │                      │                    │
▼                       ▼                      ▼                    ▼
┌──────────────┐  ┌──────────────┐  ┌────────────────┐  ┌───────────┐
│ Python AI    │  │ Blockchain   │  │  Email/Notify  │  │  File     │
│ FastAPI Svc  │  │  Hardhat     │  │  Service       │  │  Storage  │
│              │  │              │  │                │  │           │
│ - Prediction │  │ - Store Hash │  │ - Alerts       │  │ - PDFs    │
│ - Recommend  │  │ - Verify     │  │ - Notifications│  │ - Videos  │
│ - Gap Detect │  │   Record     │  │                │  │ - Docs    │
└──────────────┘  └──────────────┘  └────────────────┘  └───────────┘
```

---

## Technology Stack Details

### Backend (Spring Boot)
**Core Dependencies**:
- `spring-boot-starter-web` - REST API development
- `spring-boot-starter-security` - Authentication & Authorization
- `spring-boot-starter-data-jpa` - Database ORM
- `spring-security-jjwt` - JWT tokens
- `mysql-connector-java` - MySQL driver
- `lombok` - Code generation
- `springfox-swagger-ui` - API documentation

### Frontend (React)
**Core Libraries**:
- `react` - UI framework
- `react-router-dom` - Routing
- `axios` - HTTP client
- `recharts` - Data visualization
- `redux` - State management
- `tailwindcss` - Styling

### Mobile (Flutter)
**Core Packages**:
- `flutter` - Mobile framework
- `http` - HTTP requests
- `provider` - State management
- `charts_flutter` - Visualizations
- `shared_preferences` - Local storage

### AI/ML (Python)
**Core Libraries**:
- `fastapi` - Web framework
- `scikit-learn` - ML algorithms
- `tensorflow`/`keras` - Deep learning
- `pandas` - Data manipulation
- `numpy` - Numerical computing
- `pydantic` - Data validation

### Blockchain
**Tools & Libraries**:
- `hardhat` - Ethereum development
- `solidity` - Smart contracts
- `web3.js`/`ethers.js` - Blockchain interaction
- `truffle` - Testing & deployment

---

## Security Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                      SECURITY LAYERS                           │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  Layer 1: NETWORK SECURITY                                    │
│  ├── CORS Configuration (Cross-Origin Resource Sharing)       │
│  ├── HTTPS/TLS Encryption (Production)                        │
│  ├── Firewall Rules                                           │
│  └── Rate Limiting                                            │
│                                                                │
│  Layer 2: AUTHENTICATION                                      │
│  ├── Username/Email + Password Login                          │
│  ├── Password Hashing (BCrypt)                                │
│  ├── JWT Token Generation                                     │
│  ├── Token Refresh Mechanism                                  │
│  └── Session Management                                       │
│                                                                │
│  Layer 3: AUTHORIZATION                                       │
│  ├── Role-Based Access Control (RBAC)                         │
│  ├── Endpoint-level Authorization (@PreAuthorize)            │
│  ├── Method-level Authorization                               │
│  └── Data-level Authorization (Row Security)                  │
│                                                                │
│  Layer 4: INPUT VALIDATION                                    │
│  ├── Request Body Validation (@Valid)                        │
│  ├── Query Parameter Validation                               │
│  ├── SQL Injection Prevention (Parameterized Queries)        │
│  ├── XSS Prevention                                           │
│  └── CSRF Protection                                          │
│                                                                │
│  Layer 5: DATA PROTECTION                                     │
│  ├── Encrypted Database Connections                           │
│  ├── Sensitive Data Masking (PII)                             │
│  ├── Secure Session Storage                                   │
│  ├── Environment Variables (Secrets)                          │
│  └── Audit Logging                                            │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

**Security Implementation**:
1. **Password Security**
   - Stored as BCrypt hash (never plain text)
   - Minimum 8 characters, complexity requirements
   - Regular reset prompts

2. **API Security**
   - JWT token required for all protected endpoints
   - Token expires after 1 hour (refresh token extends session)
   - Token validation on every request

3. **Role-Based Access**
   ```java
   @PreAuthorize("hasRole('STUDENT')")
   public ResponseEntity<?> getStudentDashboard() { ... }
   
   @PreAuthorize("hasRole('TEACHER')")
   public ResponseEntity<?> getStudentList() { ... }
   
   @PreAuthorize("hasRole('ADMIN')")
   public ResponseEntity<?> manageUsers() { ... }
   ```

4. **Data Validation**
   - Input sanitization
   - Type checking
   - Length/format validation
   - Business logic validation

5. **Audit Trail**
   - All user actions logged
   - Timestamp, user ID, action, entity recorded
   - Audit logs for compliance

---

## Scalability & Performance Considerations

### Database Optimization
- Appropriate indexing on frequently queried columns
- Query optimization with proper JOIN strategies
- Connection pooling (HikariCP)
- Regular maintenance (VACUUM, ANALYZE)

### Caching Strategy
- API response caching (Redis)
- Database query result caching
- Frontend caching (HTTP cache headers)
- Mobile app local caching (SQLite)

### Load Balancing (Future)
- Spring Boot instances behind load balancer
- Session sharing via Redis
- Stateless API design

### Monitoring
- Application performance monitoring (APM)
- Error tracking
- Request/response timing
- Resource utilization

---

## Deployment Architecture (Future)

```
┌─────────────────────────────────────────────┐
│         PRODUCTION DEPLOYMENT               │
├─────────────────────────────────────────────┤
│                                             │
│  ┌────────────────────────────────────────┐ │
│  │  Docker Containers                     │ │
│  │  ├── Spring Boot Container             │ │
│  │  ├── Python AI Service Container       │ │
│  │  └── Blockchain Node Container         │ │
│  └────────────────────────────────────────┘ │
│           ▼                                  │
│  ┌────────────────────────────────────────┐ │
│  │  Kubernetes Orchestration (Optional)   │ │
│  │  ├── Pod management                    │ │
│  │  ├── Auto-scaling                      │ │
│  │  └── Service mesh                      │ │
│  └────────────────────────────────────────┘ │
│           ▼                                  │
│  ┌────────────────────────────────────────┐ │
│  │  Cloud Hosting                         │ │
│  │  ├── AWS / Google Cloud / Azure        │ │
│  │  ├── Load Balancer                     │ │
│  │  ├── CDN for static assets             │ │
│  │  └── Auto-scaling groups               │ │
│  └────────────────────────────────────────┘ │
│           ▼                                  │
│  ┌────────────────────────────────────────┐ │
│  │  Data Storage                          │ │
│  │  ├── MySQL (RDS)                       │ │
│  │  ├── Redis Cache                       │ │
│  │  └── S3 File Storage                   │ │
│  └────────────────────────────────────────┘ │
│                                             │
└─────────────────────────────────────────────┘
```

---

## Development Environment Setup

### Local Development Stack
```
┌─────────────────────────────────────────────┐
│       LOCAL DEVELOPMENT ENVIRONMENT         │
├─────────────────────────────────────────────┤
│                                             │
│  Code Editor: VS Code / IntelliJ IDEA       │
│                                             │
│  Backend:                                   │
│  ├── Java 11+ (OpenJDK)                    │
│  ├── Maven 3.6+                            │
│  ├── Spring Boot 2.7.x                     │
│  └── Running on Port 8080                  │
│                                             │
│  Frontend:                                  │
│  ├── Node.js 16+                           │
│  ├── npm/yarn                              │
│  ├── React Dev Server                      │
│  └── Running on Port 3000                  │
│                                             │
│  AI Service:                                │
│  ├── Python 3.8+                           │
│  ├── Virtual Environment                   │
│  ├── FastAPI Server                        │
│  └── Running on Port 8000                  │
│                                             │
│  Database:                                  │
│  ├── MySQL 8.0                             │
│  ├── MySQL Workbench (GUI)                 │
│  └── Running on Port 3306                  │
│                                             │
│  Blockchain:                                │
│  ├── Node.js                               │
│  ├── Hardhat Framework                     │
│  ├── Local Testnet                         │
│  └── Running on Port 8545                  │
│                                             │
│  Version Control:                           │
│  ├── Git                                   │
│  ├── GitHub Repository                     │
│  └── Feature branch workflow                │
│                                             │
└─────────────────────────────────────────────┘
```

---

**Document Version**: 1.0  
**Last Updated**: August 2026  
**Phase**: Phase 1 Complete

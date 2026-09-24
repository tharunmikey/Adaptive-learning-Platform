# Copilot Instructions - Adaptive Learning Platform

## Project Context

**Project Name**: Adaptive Learning and Personalized Student Performance Analytics Platform  
**Project Type**: Full-Stack Mini-Project (B.Tech Computer Science)  
**Current Phase**: Phase 1 - Architecture & Database ✅ COMPLETE  
**Next Phase**: Phase 2 - Spring Boot Backend  

---

## Project Overview

This is a comprehensive educational technology platform featuring:
- **Frontend**: React.js web application
- **Backend**: Spring Boot REST API
- **Database**: MySQL with 15 entities
- **AI/ML Service**: Python FastAPI for predictions
- **Blockchain**: Smart contracts for academic record verification
- **Mobile App**: Flutter cross-platform application

---

## Phase 1 Status ✅ COMPLETE

### Completed Deliverables

#### 1. Project Documentation
- ✅ README.md - Complete project overview with architecture, tech stack, and roadmap
- ✅ ARCHITECTURE.md - Detailed system architecture with 7 layers and data flow diagrams
- ✅ API_DOCUMENTATION.md - Complete REST API documentation with 50+ endpoints
- ✅ DATABASE_DESIGN.md - Comprehensive database schema with 15 tables and relationships
- ✅ SETUP_INSTRUCTIONS.md - Step-by-step setup guide for all components

#### 2. Database Implementation
- ✅ Database schema (schema.sql) with:
  - 15 normalized tables
  - Proper foreign keys and constraints
  - Strategic indexing for performance
  - 26 sample records (1 admin, 5 teachers, 20 students)
  - All relationships properly defined

#### 3. System Design
- ✅ Layered architecture (7 layers)
- ✅ Security architecture with JWT, RBAC
- ✅ Data flow diagrams
- ✅ Module interaction patterns
- ✅ Technology stack justification

#### 4. Project Structure
- ✅ Complete folder hierarchy created
- ✅ Placeholder files for all phases
- ✅ README files in key directories

---

## How to Use This Repository

### For Copilot Assistance

**Ask Copilot to:**
1. **Continue Phase 2**: "Continue with Phase 2 - Spring Boot Backend implementation"
2. **Explain Architecture**: "Explain the system architecture" (will reference ARCHITECTURE.md)
3. **Implement Features**: "Implement authentication using JWT" (will use docs)
4. **Debug Issues**: "I'm getting a database connection error" (will check configs)
5. **Generate Code**: "Create a UserController for Spring Boot" (will use API_DOCUMENTATION.md)

### File Navigation

```
Project Structure:
├── README.md                              ← Start here
├── docs/
│   ├── ARCHITECTURE.md                   ← System design
│   ├── API_DOCUMENTATION.md              ← API specs
│   ├── DATABASE_DESIGN.md                ← Schema details
│   └── SETUP_INSTRUCTIONS.md             ← Setup guide
├── database/
│   └── schema.sql                        ← MySQL schema
├── backend/                              ← Phase 2 (Next)
├── frontend/                             ← Phase 3
├── ai-service/                           ← Phase 4
├── blockchain/                           ← Phase 5
└── mobile/                               ← Phase 6
```

---

## Key Technical Decisions

### 1. Database Normalization (3NF)
- **Why**: Eliminates redundancy, ensures consistency
- **How**: Proper foreign keys, junction tables, no transitive dependencies
- **Files**: `docs/DATABASE_DESIGN.md`

### 2. Layered Architecture
- **Presentation Layer** (React + Flutter)
- **API Gateway** (Spring Boot)
- **Business Logic** (Services)
- **Data Access** (JPA Repositories)
- **External Services** (AI, Blockchain)

**Files**: `docs/ARCHITECTURE.md`

### 3. JWT Authentication
- **Why**: Stateless, scalable, RESTful
- **How**: Access token (1 hour) + Refresh token
- **Security**: Token validation on every request
- **Files**: `docs/API_DOCUMENTATION.md` (Auth endpoints)

### 4. MySQL Database
- **Why**: ACID compliance, reliability, easy setup
- **How**: InnoDB engine, UTF-8MB4 charset
- **Scalability**: Proper indexing, normalization
- **Files**: `database/schema.sql`

---

## Development Guidelines

### Code Organization

**Spring Boot**:
```
backend/src/main/java/com/alp/
├── controller/      ← REST endpoints
├── service/         ← Business logic
├── repository/      ← Data access
├── model/           ← Entity classes
├── security/        ← JWT, Auth
├── config/          ← Configurations
└── exception/       ← Custom exceptions
```

**React**:
```
frontend/src/
├── components/
│   ├── Auth/        ← Login/Register
│   ├── Dashboard/   ← Main UI
│   ├── Analytics/   ← Charts
│   └── Common/      ← Reusable
├── pages/           ← Page components
├── services/        ← API calls
└── utils/           ← Helpers
```

### Naming Conventions

**Java**:
- Classes: PascalCase (UserService, StudentController)
- Variables: camelCase (firstName, enrollmentNumber)
- Constants: UPPER_SNAKE_CASE (MAX_LOGIN_ATTEMPTS)

**Database**:
- Tables: snake_case (assessment_results)
- Columns: snake_case (student_id, created_at)
- Constraints: Descriptive (unique_enrollment, idx_student_id)

**API**:
- Endpoints: kebab-case (/api/students, /api/assessment-results)
- JSON fields: camelCase ({"studentId": 1, "firstName": "John"})

### Security Best Practices

✅ **Required**:
- All passwords hashed with BCrypt
- JWT tokens in Authorization header
- Role-based access control (RBAC)
- Input validation on all endpoints
- SQL injection prevention (parameterized queries)
- CORS properly configured
- Secrets in environment variables

❌ **Never**:
- Hardcode API keys or passwords
- Store plain text passwords
- Skip input validation
- Allow unauthorized access to data
- Expose sensitive info in logs

---

## Testing Requirements

### Unit Tests
- All service classes
- All repository queries
- Validation logic
- Utility methods

### Integration Tests
- API endpoints (with real DB)
- Authentication flow
- Database transactions
- Error handling

### Test Coverage Target
- Backend: > 80%
- Frontend: > 70%
- AI Service: > 75%

---

## Performance Considerations

### Database
- Proper indexing (15 strategic indexes)
- Query optimization
- Connection pooling
- Cache frequently accessed data

### API
- Response pagination
- Request rate limiting
- API response compression
- Efficient JSON serialization

### Frontend
- Lazy loading components
- Image optimization
- Code splitting
- Caching strategies

---

## Known Limitations & Future Work

### Phase 1 Limitations
- No actual implementation yet (architecture only)
- No real blockchain on mainnet (Hardhat local only)
- No ML models trained yet (framework only)

### Future Enhancements
- Real-time WebSocket updates
- Advanced analytics with BI tools
- Mobile offline-first sync
- Multi-language support
- SSO integration
- Video processing for engagement
- IoT sensor integration

---

## Common Commands

### Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
mvn test
```

### Frontend
```bash
cd frontend
npm install
npm start
npm test
npm build
```

### AI Service
```bash
cd ai-service
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

### Database
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p adaptive_learning_platform
```

---

## Key Contacts for Features

### StudentDashboard
- Files: `frontend/src/components/Dashboard/StudentDashboard.tsx`
- API: `GET /api/students/{id}/dashboard`
- Database: `students, enrollments, assessment_results`

### PerformancePrediction
- Files: `ai-service/app/routes/predict.py`
- API: `POST /api/ai/predict`
- Model: `ai-service/app/models/performance_model.py`

### BlockchainVerification
- Files: `blockchain/contracts/AcademicRecord.sol`
- API: `POST /api/blockchain/record`
- Service: `blockchain/scripts/deploy.js`

---

## Phase 2 Preview

**Sprint**: Spring Boot Backend Implementation

**Key Tasks**:
1. Create entity classes (15 models)
2. Implement JPA repositories (15 repositories)
3. Create service layer (10+ services)
4. Build REST controllers (10+ controllers)
5. Implement authentication
6. Add input validation
7. Create error handling
8. Write integration tests

**Estimated Duration**: 1 week  
**Start Condition**: After Phase 1 completion ✅

---

## Documentation Standards

### Every File Should Include
```
/**
 * Brief description
 * 
 * Detailed explanation of what this does
 * 
 * @author Team Name
 * @version 1.0
 * @since August 2026
 */
```

### Every Function Should Include
```
/**
 * What this function does
 * 
 * @param paramName Description
 * @return Description of return value
 * @throws ExceptionType When this is thrown
 */
```

---

## Compliance Checklist

- ✅ Phase 1 architecture complete
- ✅ Database schema designed and tested
- ✅ API specifications documented
- ✅ Security architecture defined
- ✅ Sample data provided
- ✅ Setup instructions clear
- ⏳ Phase 2 ready to start

---

## Support & Resources

**Internal Documentation**:
- README.md - Project overview
- docs/ARCHITECTURE.md - Technical details
- docs/API_DOCUMENTATION.md - API reference
- docs/DATABASE_DESIGN.md - Schema details
- docs/SETUP_INSTRUCTIONS.md - Setup guide

**External Resources**:
- Spring Boot: https://spring.io/
- React: https://react.dev/
- MySQL: https://dev.mysql.com/
- Hardhat: https://hardhat.org/
- Flutter: https://flutter.dev/

---

**Last Updated**: August 29, 2026  
**Copilot Instructions Version**: 1.0  
**Phase Status**: Phase 1 Complete ✅ | Phase 2 Ready ⏳

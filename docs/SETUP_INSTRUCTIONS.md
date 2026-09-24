# SETUP INSTRUCTIONS - Adaptive Learning Platform

## Phase 1: Architecture & Database - COMPLETE ✅

Project workspace has been successfully initialized with complete documentation and database schema.

---

## Quick Start Guide

### Prerequisites Installation

#### 1. Java (Spring Boot Backend)
```bash
# Download Java 11+ from:
# https://www.oracle.com/java/technologies/downloads/

# Verify installation
java -version
```

#### 2. Maven (Build Tool)
```bash
# Download from: https://maven.apache.org/download.cgi

# Verify installation
mvn -version
```

#### 3. MySQL Database
```bash
# Download MySQL 8.0 from:
# https://dev.mysql.com/downloads/mysql/

# Verify installation
mysql --version

# Start MySQL service (Windows)
net start MySQL80

# Start MySQL service (Linux/Mac)
brew services start mysql
# or
sudo systemctl start mysql
```

#### 4. Node.js (React Frontend & Blockchain)
```bash
# Download from: https://nodejs.org/ (LTS version)

# Verify installation
node --version
npm --version
```

#### 5. Python (AI/ML Service)
```bash
# Download from: https://www.python.org/downloads/

# Verify installation
python --version
```

#### 6. Flutter (Mobile App)
```bash
# Download from: https://flutter.dev/docs/get-started/install

# Verify installation
flutter --version
```

---

## Project Structure Setup

### Directory Layout
```
Mini-Project/
├── backend/                 # Phase 2
├── frontend/                # Phase 3
├── ai-service/             # Phase 4
├── mobile/                 # Phase 6
├── blockchain/             # Phase 5
├── database/               # Phase 1 ✅
│   ├── schema.sql         # Database schema (DONE)
│   └── README.md
├── docs/                   # Phase 1 ✅
│   ├── ARCHITECTURE.md     # Complete (DONE)
│   ├── API_DOCUMENTATION.md # Complete (DONE)
│   ├── DATABASE_DESIGN.md  # Complete (DONE)
│   ├── SETUP_INSTRUCTIONS.md # This file
│   ├── UML_DIAGRAMS.md     # TODO (Phase 8)
│   └── PROJECT_REPORT.md   # TODO (Phase 8)
├── .github/
│   └── copilot-instructions.md
├── README.md               # Complete ✅
└── .gitignore
```

---

## Phase 1: Database Setup (COMPLETE ✅)

### Step 1: Create MySQL Database

```bash
# Start MySQL
mysql -u root -p

# Run the schema file
mysql -u root -p < database/schema.sql

# Verify database creation
mysql -u root -p -e "USE adaptive_learning_platform; SHOW TABLES;"
```

**Expected Output** (15 tables):
```
audit_log
notifications
users
students
teachers
admins
courses
subjects
enrollments
assessments
assessment_results
attendance
learning_activity
subject_performance
recommendations
performance_predictions
blockchain_records
```

### Step 2: Verify Sample Data

```bash
# Connect to database
mysql -u root -p adaptive_learning_platform

# Check users count
SELECT 'USERS' as Table_Name, COUNT(*) as Records FROM users
UNION ALL
SELECT 'STUDENTS', COUNT(*) FROM students
UNION ALL
SELECT 'TEACHERS', COUNT(*) FROM teachers
UNION ALL
SELECT 'COURSES', COUNT(*) FROM courses
UNION ALL
SELECT 'ASSESSMENTS', COUNT(*) FROM assessments;
```

**Expected Results**:
- Users: 26 (1 admin + 5 teachers + 20 students)
- Students: 20
- Teachers: 5
- Courses: 5
- Assessments: 9

### Step 3: Database Configuration for Backend

Create `backend/src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/adaptive_learning_platform?useSSL=false&serverTimezone=UTC
    username: root
    password: your_mysql_password
    driver-class-name: com.mysql.cj.jdbc.Driver
  
  jpa:
    hibernate:
      ddl-auto: validate
    show-sql: false
    properties:
      hibernate:
        format_sql: true
        dialect: org.hibernate.dialect.MySQL8Dialect
  
  application:
    name: adaptive-learning-platform

server:
  port: 8080
  servlet:
    context-path: /api

logging:
  level:
    root: INFO
    com.alp: DEBUG
```

---

## Phase 2: Backend Setup (NEXT ⏭️)

### Step 1: Create Spring Boot Project Structure

```bash
cd backend
mkdir -p src/main/java/com/alp/{controller,service,repository,model,security,config,exception,dto}
mkdir -p src/main/resources
mkdir -p src/test/java
```

### Step 2: Create pom.xml

The pom.xml will include:
- Spring Boot Starter Web
- Spring Boot Starter Security
- Spring Boot Starter Data JPA
- MySQL Connector
- JWT (jjwt)
- Lombok
- Swagger/Springfox

### Step 3: Entity Classes

Will be generated based on database schema with:
- All 15 entities (User, Student, Teacher, etc.)
- JPA annotations
- Relationships (@OneToMany, @ManyToOne, etc.)
- Validation annotations

### Step 4: REST Controllers

Will implement:
- AuthController
- UserController
- StudentController
- TeacherController
- CourseController
- AssessmentController
- And 7 more controllers

---

## Phase 3: Frontend Setup (AFTER PHASE 2)

### Step 1: Create React App

```bash
cd frontend
npx create-react-app .
# or
npm init vite@latest . -- --template react
```

### Step 2: Install Dependencies

```bash
npm install
npm install axios react-router-dom redux react-redux recharts
npm install -D tailwindcss postcss autoprefixer
```

### Step 3: Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   ├── Dashboard/
│   │   ├── Analytics/
│   │   ├── Common/
│   │   └── Layout/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.js
│   └── index.js
├── public/
└── package.json
```

---

## Phase 4: AI/ML Service Setup (AFTER PHASE 2)

### Step 1: Create Python Environment

```bash
cd ai-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

### Step 2: Install Dependencies

```bash
pip install fastapi uvicorn
pip install scikit-learn pandas numpy
pip install tensorflow  # Optional, for deep learning
pip install pydantic python-dotenv
```

### Step 3: Project Structure

```
ai-service/
├── app/
│   ├── main.py
│   ├── models/
│   │   ├── performance_model.py
│   │   └── recommendation_engine.py
│   ├── routes/
│   │   ├── predict.py
│   │   └── recommend.py
│   └── utils/
├── requirements.txt
├── .env
└── README.md
```

---

## Phase 5: Blockchain Setup (AFTER PHASE 4)

### Step 1: Initialize Hardhat

```bash
cd blockchain
npm init -y
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npx hardhat
```

### Step 2: Create Smart Contract

```solidity
// contracts/AcademicRecord.sol
pragma solidity ^0.8.0;

contract AcademicRecord {
    struct Record {
        bytes32 dataHash;
        uint256 timestamp;
        bool verified;
    }
    
    mapping(uint256 => Record) public records;
    
    function storeRecord(uint256 recordId, bytes32 dataHash) public {
        records[recordId] = Record(dataHash, block.timestamp, true);
    }
    
    function verifyRecord(uint256 recordId, bytes32 dataHash) public view returns (bool) {
        return records[recordId].dataHash == dataHash;
    }
}
```

### Step 3: Local Network Setup

```bash
# Start local Hardhat network
npx hardhat node
# In another terminal
npx hardhat run scripts/deploy.js --network localhost
```

---

## Phase 6: Mobile App Setup (AFTER PHASE 3)

### Step 1: Create Flutter Project

```bash
flutter create adaptive_learning_app
cd adaptive_learning_app
```

### Step 2: Project Structure

```
adaptive_learning_app/
├── lib/
│   ├── main.dart
│   ├── screens/
│   ├── models/
│   ├── services/
│   └── widgets/
├── pubspec.yaml
└── test/
```

### Step 3: Configure Pubspec.yaml

```yaml
dependencies:
  flutter:
    sdk: flutter
  http: ^0.13.0
  provider: ^6.0.0
  fl_chart: ^0.60.0
  shared_preferences: ^2.0.0
```

---

## Development Workflow

### 1. Starting the Application Stack

**Terminal 1: Backend**
```bash
cd backend
mvn spring-boot:run
# Runs on http://localhost:8080/api
```

**Terminal 2: Frontend**
```bash
cd frontend
npm start
# Runs on http://localhost:3000
```

**Terminal 3: AI Service**
```bash
cd ai-service
source venv/bin/activate
python -m uvicorn app.main:app --reload
# Runs on http://localhost:8000
```

**Terminal 4: Blockchain (Optional)**
```bash
cd blockchain
npx hardhat node
# Local Ethereum network on http://localhost:8545
```

### 2. Testing Endpoints

```bash
# Test Backend API
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student001@alp.edu","password":"password"}'

# Test AI Service
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"student_id":1,"course_id":1}'

# Test Frontend
Open http://localhost:3000 in browser
```

---

## Environment Variables

### Backend (.env or application.yml)
```
DB_URL=jdbc:mysql://localhost:3306/adaptive_learning_platform
DB_USER=root
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRATION=3600000
AI_SERVICE_URL=http://localhost:8000
BLOCKCHAIN_RPC=http://localhost:8545
```

### AI Service (.env)
```
DATABASE_URL=mysql://root:password@localhost:3306/adaptive_learning_platform
JWT_SECRET=your_jwt_secret_key
MODEL_PATH=./models/
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_AI_SERVICE_URL=http://localhost:8000
REACT_APP_BLOCKCHAIN_RPC=http://localhost:8545
```

---

## Common Issues & Solutions

### 1. MySQL Connection Error
```
Error: Access denied for user 'root'@'localhost'
Solution: Check password in application.yml, ensure MySQL is running
```

### 2. Port Already in Use
```
Error: Port 8080 is already in use
Solution: Kill process or change port in application.yml
# Windows: netstat -ano | findstr :8080
# Linux: lsof -i :8080
```

### 3. Module Not Found (Frontend)
```
Error: Module not found
Solution: Run `npm install` in frontend directory
```

### 4. Python Virtual Environment Issue
```
Error: No module named 'fastapi'
Solution: Activate venv and run: pip install -r requirements.txt
```

### 5. Database Schema Error
```
Error: Table doesn't exist
Solution: Run schema.sql again: mysql -u root -p < database/schema.sql
```

---

## Testing Checklist

- [ ] Database: All 15 tables created
- [ ] Database: Sample data loaded (26 users, 5 courses, etc.)
- [ ] Backend: Spring Boot starts without errors
- [ ] Backend: Database connection successful
- [ ] Frontend: React app compiles and runs
- [ ] Frontend: Can navigate to login page
- [ ] AI Service: FastAPI server starts
- [ ] Blockchain: Hardhat local network runs
- [ ] APIs: Authentication endpoint responds
- [ ] APIs: Student dashboard endpoint responds

---

## Next Steps (Phase 2)

1. Create Spring Boot project structure
2. Implement entity classes based on database schema
3. Create JPA repositories for all entities
4. Implement authentication and JWT security
5. Create REST controllers and services
6. Add input validation and error handling
7. Implement business logic for analytics
8. Create integration tests

---

## Documentation Files Generated

✅ **Phase 1 Complete**:
- [README.md](../README.md) - Project overview
- [ARCHITECTURE.md](ARCHITECTURE.md) - System architecture
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - REST API specs
- [DATABASE_DESIGN.md](DATABASE_DESIGN.md) - Database schema
- [database/schema.sql](../database/schema.sql) - SQL schema

📝 **Phase 8 (To be generated)**:
- UML Diagrams
- Project Report (Academic Documentation)
- Presentation Content
- Testing Documentation

---

## Project Roadmap

| Phase | Duration | Status |
|-------|----------|--------|
| 1 | Week 1 | ✅ COMPLETE |
| 2 | Week 2 | ⏳ TODO |
| 3 | Week 3 | ⏳ TODO |
| 4 | Week 4 | ⏳ TODO |
| 5 | Week 5 | ⏳ TODO |
| 6 | Week 6 | ⏳ TODO |
| 7 | Week 7 | ⏳ TODO |
| 8 | Week 8 | ⏳ TODO |

---

## Additional Resources

- **Spring Boot Docs**: https://spring.io/projects/spring-boot
- **React Docs**: https://react.dev
- **Flutter Docs**: https://flutter.dev/docs
- **MySQL Docs**: https://dev.mysql.com/doc/
- **Hardhat Docs**: https://hardhat.org/docs
- **FastAPI Docs**: https://fastapi.tiangolo.com/

---

**Setup Guide Version**: 1.0  
**Last Updated**: August 2026  
**Ready for Phase 2**: YES ✅

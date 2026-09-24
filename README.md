# Adaptive Learning and Personalized Student Performance Analytics Platform

## Project Overview

An intelligent educational technology platform that leverages AI, blockchain, web technologies, and mobile applications to provide personalized learning experiences, predict student performance, and maintain secure academic records.

**Project Code:** PRJ_646  
**Academic Track:** B.Tech Computer Science Mini-Project  
**SDG Alignment:** UN SDG 4 – Quality Education

---

## Problem Statement

Traditional educational systems lack:
- **Personalized Learning**: One-size-fits-all curriculum doesn't adapt to individual student needs
- **Early Risk Detection**: Teachers struggle to identify struggling students in time
- **Data-Driven Insights**: Limited analytics to understand student performance patterns
- **Predictive Analytics**: No mechanism to predict future performance and intervene early
- **Academic Integrity**: No secure, tamper-proof record of academic achievements
- **Accessibility**: Mobile-first access to learning analytics is limited

---

## Proposed Solution

A comprehensive platform providing:

### 1. **Personalized Learning Engine**
- AI-driven recommendation system based on performance analysis
- Identification of weak subjects and learning gaps
- Customized resource recommendations

### 2. **Performance Analytics**
- Real-time dashboard displaying student metrics
- Learning progress tracking
- Attendance and assessment analytics

### 3. **Deep Learning Predictions**
- Student performance prediction models
- Risk level classification (Low/Medium/High)
- Early warning system for at-risk students

### 4. **Blockchain Integration**
- Academic record integrity verification
- Tamper-evident record management
- Secure credential storage

### 5. **Multi-Platform Accessibility**
- Web-based dashboards (React)
- Mobile application (Flutter)
- Role-based interfaces (Student/Teacher/Admin)

---

## Key Features

### Student Features
- ✅ Dashboard with performance overview
- ✅ View marks, attendance, and progress
- ✅ AI-generated performance predictions
- ✅ Learning gap analysis and weak subject identification
- ✅ Personalized learning recommendations
- ✅ Performance analytics with visualizations
- ✅ Blockchain-verified certificate viewing

### Teacher Features
- ✅ Student management and monitoring
- ✅ Attendance tracking and management
- ✅ Assessment creation and grading
- ✅ Individual student analytics
- ✅ At-risk student identification
- ✅ Class-wide performance analysis
- ✅ AI insights on student performance

### Administrator Features
- ✅ Complete user and course management
- ✅ System-wide analytics dashboard
- ✅ Role-based access control
- ✅ Blockchain record verification
- ✅ User creation and role assignment

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                            │
├───────────────────┬──────────────────────┬──────────────────────┤
│   React Web App   │   Flutter Mobile App  │   Admin Dashboard    │
│  (Student/Teacher)│   (Student Access)   │   (Admin Interface)  │
└─────────┬─────────┴──────────┬───────────┴──────────┬───────────┘
          │                    │                      │
          └────────────────────┼──────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────────┐
│                    API GATEWAY LAYER                             │
│          Spring Boot REST API (Port 8080)                       │
├─────────────────────────────────────────────────────────────────┤
│ Authentication │ User Mgmt │ Assessment │ Analytics │ Blockchain│
└──────────────────────────────┬──────────────────────────────────┘
                               │
         ┌─────────────┬────────┼────────┬──────────────┐
         │             │        │        │              │
┌────────▼────┐  ┌────▼──────┐ │  ┌─────▼──────┐  ┌───▼──────┐
│   MySQL     │  │ Python AI │ │  │ Blockchain │  │  JWT     │
│  Database   │  │  Service  │ │  │  (Hardhat) │  │  Auth    │
└─────────────┘  └───────────┘ │  └────────────┘  └──────────┘
                               │
                         ┌──────▼──────┐
                         │  File Store │
                         │  (Resources)│
                         └─────────────┘
```

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend Web** | React.js, Redux, Axios, Recharts | UI/UX Dashboard |
| **Frontend Mobile** | Flutter, Dart | Cross-platform Mobile App |
| **Backend** | Spring Boot, Spring Security, Spring Data JPA | REST APIs, Business Logic |
| **Database** | MySQL 8.0 | Data Persistence |
| **AI/ML Service** | Python, FastAPI, Scikit-learn, TensorFlow | ML Models & Predictions |
| **Blockchain** | Solidity, Hardhat, Ethereum | Record Verification |
| **Authentication** | JWT (JSON Web Tokens) | Secure API Access |
| **Documentation** | Swagger/OpenAPI | API Documentation |

---

## Project Structure

```
adaptive-learning-platform/
├── backend/                          # Spring Boot Backend
│   ├── src/
│   │   ├── main/java/com/alp/
│   │   │   ├── controller/          # REST Controllers
│   │   │   ├── service/             # Business Logic
│   │   │   ├── repository/          # Data Access Layer
│   │   │   ├── model/               # Entity Classes
│   │   │   ├── security/            # JWT & Security
│   │   │   └── config/              # Configurations
│   │   └── resources/
│   │       ├── application.yml       # Configuration
│   │       └── data.sql             # Sample Data
│   ├── pom.xml                      # Maven Dependencies
│   └── README.md
│
├── frontend/                         # React Frontend
│   ├── src/
│   │   ├── components/              # React Components
│   │   │   ├── Auth/                # Login/Register
│   │   │   ├── Dashboard/           # Main Dashboards
│   │   │   ├── Analytics/           # Charts & Analytics
│   │   │   ├── Common/              # Reusable Components
│   │   │   └── Layout/              # Layout Components
│   │   ├── pages/                   # Page Components
│   │   ├── services/                # API Services
│   │   ├── utils/                   # Utilities
│   │   └── App.js
│   ├── package.json                 # Dependencies
│   └── README.md
│
├── ai-service/                       # Python AI/ML Service
│   ├── app/
│   │   ├── main.py                  # FastAPI App
│   │   ├── models/
│   │   │   ├── performance_model.py # ML Models
│   │   │   └── recommendation_engine.py
│   │   ├── routes/
│   │   │   ├── predict.py           # Prediction APIs
│   │   │   └── recommend.py         # Recommendation APIs
│   │   └── utils/
│   ├── requirements.txt              # Python Dependencies
│   └── README.md
│
├── mobile/                           # Flutter Mobile App
│   ├── lib/
│   │   ├── main.dart                # Entry Point
│   │   ├── screens/                 # UI Screens
│   │   ├── services/                # API Services
│   │   └── models/                  # Data Models
│   ├── pubspec.yaml                 # Dependencies
│   └── README.md
│
├── blockchain/                       # Blockchain Integration
│   ├── contracts/
│   │   └── AcademicRecord.sol        # Smart Contract
│   ├── scripts/
│   │   └── deploy.js                # Deployment Script
│   ├── hardhat.config.js            # Hardhat Config
│   └── README.md
│
├── database/                         # Database Schema
│   ├── schema.sql                   # Complete Schema
│   ├── sample_data.sql              # Sample Data
│   └── README.md
│
├── docs/                             # Documentation
│   ├── ARCHITECTURE.md              # System Architecture
│   ├── API_DOCUMENTATION.md         # API Specs
│   ├── DATABASE_DESIGN.md           # Database Schema
│   ├── SETUP_INSTRUCTIONS.md        # Setup Guide
│   ├── UML_DIAGRAMS.md              # UML Diagrams
│   └── PROJECT_REPORT.md            # Academic Report
│
├── .github/
│   └── copilot-instructions.md      # VS Code AI Instructions
│
└── README.md                         # This File
```

---

## Phase 1: Architecture & Database Design

### Objectives
✅ Design complete system architecture  
✅ Create database schema with all tables  
✅ Define REST API endpoints  
✅ Document project structure  
✅ Prepare development environment  

### Database Schema

**Core Tables:**
- `users` - All system users (Students, Teachers, Admins)
- `students` - Student profile and metadata
- `teachers` - Teacher information
- `courses` - Available courses
- `subjects` - Course subjects
- `enrollments` - Student course enrollments
- `assessments` - Assignments and exams
- `assessment_results` - Student marks and scores
- `attendance` - Attendance records
- `learning_activity` - Learning resource access logs
- `recommendations` - AI-generated recommendations
- `performance_predictions` - ML model predictions
- `blockchain_records` - Blockchain hash verification
- `notifications` - System notifications

---

## Phase Roadmap

| Phase | Focus | Duration |
|-------|-------|----------|
| Phase 1 | Architecture & Database | Week 1 |
| Phase 2 | Spring Boot Backend | Week 2 |
| Phase 3 | React Frontend | Week 3 |
| Phase 4 | AI/ML Service | Week 4 |
| Phase 5 | Blockchain Integration | Week 5 |
| Phase 6 | Flutter Mobile App | Week 6 |
| Phase 7 | Testing & Optimization | Week 7 |
| Phase 8 | Documentation & Presentation | Week 8 |

---

## Installation & Setup

### Prerequisites
- Java 11+ (Spring Boot)
- Node.js 16+ (React)
- Python 3.8+ (AI Service)
- MySQL 8.0+
- Flutter 3.0+
- Git

### Quick Start

1. **Clone/Setup Project**
```bash
cd Mini-Project
```

2. **Database Setup**
```bash
mysql -u root -p < database/schema.sql
```

3. **Backend**
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

4. **Frontend**
```bash
cd frontend
npm install
npm start
```

5. **AI Service**
```bash
cd ai-service
pip install -r requirements.txt
python app/main.py
```

---

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - Logout

### Student Endpoints
- `GET /api/students/{id}` - Get student profile
- `GET /api/students/{id}/dashboard` - Student dashboard data
- `GET /api/students/{id}/performance` - Performance analytics
- `GET /api/students/{id}/attendance` - Attendance records
- `GET /api/students/{id}/recommendations` - Personalized recommendations
- `GET /api/students/{id}/predictions` - Performance predictions

### Teacher Endpoints
- `GET /api/teachers/{id}/students` - Assigned students
- `POST /api/assessments` - Create assessment
- `POST /api/attendance` - Record attendance
- `GET /api/teachers/{id}/analytics` - Class analytics

### Admin Endpoints
- `GET /api/admin/users` - All users
- `POST /api/admin/users` - Create user
- `GET /api/admin/analytics` - System analytics

### AI Endpoints
- `POST /api/ai/predict` - Predict student performance
- `GET /api/ai/recommendations/{studentId}` - Get recommendations

### Blockchain Endpoints
- `POST /api/blockchain/record` - Store record on blockchain
- `GET /api/blockchain/verify/{recordId}` - Verify record

---

## Security Features

✅ JWT-based Authentication  
✅ Password Hashing (BCrypt)  
✅ Role-Based Access Control (RBAC)  
✅ Input Validation & Sanitization  
✅ CORS Configuration  
✅ Environment Variables for Secrets  
✅ Secure API Endpoints  

---

## SDG 4 – Quality Education Alignment

This platform contributes to SDG 4 by:

1. **Promoting Inclusive Education**
   - Accessible web and mobile interfaces
   - Supports diverse learning needs through personalization
   
2. **Ensuring Equitable Learning**
   - Real-time performance monitoring
   - Early identification of struggling learners
   - Targeted interventions based on data
   
3. **Enhancing Learning Outcomes**
   - AI-powered recommendations improve student performance
   - Data-driven insights for educators
   - Personalized learning paths
   
4. **Supporting Teachers**
   - Analytics tools for better decision-making
   - Early warning system for at-risk students
   - Efficient classroom management
   
5. **Building Institutional Capacity**
   - Secure, blockchain-verified academic records
   - Comprehensive student data management

---

## Success Metrics

- ✅ Student performance improvement through recommendations
- ✅ Early identification of at-risk students (>90% accuracy)
- ✅ Teacher efficiency in managing large classrooms
- ✅ Secure, verifiable academic records on blockchain
- ✅ Mobile accessibility increasing platform engagement
- ✅ Actionable insights from AI analytics

---

## Development Team

- **Full-Stack Developer**: Backend, Frontend, Integration
- **AI/ML Engineer**: Machine Learning Models, Predictions
- **Blockchain Developer**: Smart Contracts, Verification
- **Database Architect**: Schema Design, Optimization
- **UI/UX Designer**: Interface Design, User Experience
- **Mobile Developer**: Flutter Application

---

## Future Enhancements

- Real-time collaborative learning features
- Integration with external learning platforms (LMS)
- Advanced NLP for content recommendations
- Video processing for engagement analysis
- IoT sensors for in-class activity tracking
- Gamification and achievement badges
- Parent/Guardian portal
- Advanced predictive models with ensemble learning

---

## Important Notes

- **Demo Blockchain**: Uses local Hardhat network for demonstration
- **Sample Data**: Includes 20 students with varying performance levels
- **Security**: Passwords never stored in plain text; all sensitive data encrypted

---

## Documentation

For detailed documentation, see:
- [Architecture Design](docs/ARCHITECTURE.md)
- [Database Schema](docs/DATABASE_DESIGN.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Setup Instructions](docs/SETUP_INSTRUCTIONS.md)
- [UML Diagrams](docs/UML_DIAGRAMS.md)
- [Project Report](docs/PROJECT_REPORT.md)

---

## License

Academic Project - B.Tech CSE Mini-Project

---

**Last Updated**: August 2026  
**Project Status**: Phase 1 - Architecture & Database Complete

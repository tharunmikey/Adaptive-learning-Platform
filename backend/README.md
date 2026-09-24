# Backend - Spring Boot REST API

## Overview

Spring Boot REST API backend for the Adaptive Learning Platform.

## Status

**Phase**: Phase 2 (TODO) ⏳

## Structure

```
backend/
├── src/main/java/com/alp/
│   ├── controller/      # REST endpoints
│   ├── service/         # Business logic
│   ├── repository/      # Data access
│   ├── model/           # Entity classes
│   ├── security/        # JWT & Auth
│   ├── config/          # Configurations
│   ├── exception/       # Custom exceptions
│   └── dto/             # Data transfer objects
├── src/main/resources/
│   ├── application.yml  # Configuration
│   └── data.sql         # Sample data
├── pom.xml              # Maven dependencies
└── README.md
```

## Technology Stack

- **Java**: 11+
- **Spring Boot**: 2.7.x
- **Spring Security**: JWT authentication
- **Spring Data JPA**: ORM & persistence
- **MySQL**: Database
- **Maven**: Build tool

## Getting Started

### Prerequisites

- Java 11 or higher
- Maven 3.6+
- MySQL 8.0+
- Database setup complete (run `database/schema.sql`)

### Installation

1. Clone the repository
2. Navigate to backend folder
3. Run: `mvn clean install`
4. Run: `mvn spring-boot:run`
5. API available at: `http://localhost:8080/api`

## Phase 2 Tasks

- [ ] Create entity classes (15 models)
- [ ] Implement JPA repositories (15 repositories)
- [ ] Create service layer (10+ services)
- [ ] Build REST controllers (10+ controllers)
- [ ] Implement JWT authentication
- [ ] Add input validation
- [ ] Create error handling
- [ ] Write integration tests

## API Documentation

See [API_DOCUMENTATION.md](../docs/API_DOCUMENTATION.md) for complete API specs.

Endpoint categories:
- Authentication: `/api/auth/**`
- Users: `/api/users/**`
- Students: `/api/students/**`
- Teachers: `/api/teachers/**`
- Courses: `/api/courses/**`
- Assessments: `/api/assessments/**`
- Analytics: `/api/analytics/**`
- AI/ML: `/api/ai/**`
- Blockchain: `/api/blockchain/**`

## Security

- JWT token-based authentication
- Role-based access control (RBAC)
- Password hashing with BCrypt
- Input validation & sanitization
- CORS configuration
- Secure headers

## Configuration

Edit `src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/adaptive_learning_platform
    username: root
    password: your_password
  jpa:
    hibernate:
      ddl-auto: validate
server:
  port: 8080
```

## Testing

```bash
mvn test
mvn verify
```

## Dependencies

- Spring Boot Starter Web
- Spring Boot Starter Security
- Spring Boot Starter Data JPA
- MySQL Connector
- JWT (jjwt)
- Lombok
- Swagger/Springfox
- JUnit 5

## Next Steps

1. Implement entity classes
2. Create JPA repositories
3. Build service layer
4. Create REST controllers
5. Implement authentication
6. Add validation
7. Test all endpoints

**Estimated Duration**: Phase 2 (1 week)

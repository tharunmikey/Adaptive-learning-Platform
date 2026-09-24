# Mobile App - Flutter Application

## Overview

Cross-platform mobile application for the Adaptive Learning Platform built with Flutter.

## Status

**Phase**: Phase 6 (TODO) ⏳

## Structure

```
mobile/
├── lib/
│   ├── main.dart            # Entry point
│   ├── screens/
│   │   ├── splash_screen.dart
│   │   ├── login_screen.dart
│   │   ├── register_screen.dart
│   │   ├── dashboard_screen.dart
│   │   ├── profile_screen.dart
│   │   ├── performance_screen.dart
│   │   ├── attendance_screen.dart
│   │   ├── recommendations_screen.dart
│   │   └── notifications_screen.dart
│   ├── models/
│   │   ├── user.dart
│   │   ├── student.dart
│   │   ├── course.dart
│   │   └── assessment.dart
│   ├── services/
│   │   ├── api_service.dart
│   │   ├── auth_service.dart
│   │   └── storage_service.dart
│   └── widgets/
│       ├── custom_appbar.dart
│       ├── custom_drawer.dart
│       └── charts.dart
├── pubspec.yaml             # Dependencies
├── android/                 # Android configuration
├── ios/                     # iOS configuration
└── README.md
```

## Technology Stack

- **Flutter**: 3.0+
- **Dart**: Programming language
- **Provider**: State management
- **Dio**: HTTP client
- **FL Chart**: Data visualization
- **Shared Preferences**: Local storage

## Getting Started

### Prerequisites

- Flutter SDK 3.0+
- Dart SDK (included with Flutter)
- Android Studio or Xcode
- Backend API running (localhost:8080)

### Installation

1. Install Flutter:
   ```bash
   # Download from https://flutter.dev/docs/get-started/install
   flutter --version
   ```

2. Create Flutter project:
   ```bash
   flutter create adaptive_learning_app
   cd adaptive_learning_app
   ```

3. Get dependencies:
   ```bash
   flutter pub get
   ```

4. Run app:
   ```bash
   flutter run
   ```

## Phase 6 Tasks

- [ ] Setup Flutter project structure
- [ ] Create splash screen
- [ ] Implement authentication screens
- [ ] Build student dashboard
- [ ] Create profile screen
- [ ] Build performance analytics
- [ ] Implement attendance view
- [ ] Create recommendations screen
- [ ] Add notifications
- [ ] Implement offline-first caching
- [ ] Add push notifications
- [ ] Test on Android and iOS
- [ ] Performance optimization

## Key Screens

### 1. Splash Screen
- App logo
- Loading animation
- Initialization

### 2. Authentication
- Login screen
- Registration screen
- Password reset

### 3. Student Dashboard
- Overall performance
- Enrolled courses
- Recent assessments
- Predictions
- Quick links

### 4. Profile Screen
- Student information
- CGPA
- Enrollment details
- Contact information
- Logout

### 5. Performance Analytics
- Course-wise performance
- Subject-wise performance
- Trends and graphs
- Attendance details

### 6. Attendance
- Course-wise attendance
- Attendance percentage
- Detailed history

### 7. Recommendations
- Learning recommendations
- Resources
- Study materials
- Personalized suggestions

### 8. Notifications
- System alerts
- Recommendations
- Assessment updates
- Mark notifications

## API Integration

Backend API endpoints: `http://localhost:8080/api`

Key endpoints used:
- `/auth/login` - Authentication
- `/students/{id}/dashboard` - Dashboard data
- `/students/{id}/performance` - Performance
- `/students/{id}/attendance` - Attendance
- `/students/{id}/recommendations` - Recommendations

## State Management

Using Provider:

```dart
class AuthProvider with ChangeNotifier {
  // User authentication state
}

class StudentProvider with ChangeNotifier {
  // Student data and dashboard
}

class PerformanceProvider with ChangeNotifier {
  // Performance data
}
```

## Local Storage

Shared Preferences for:
- User token
- User profile (cached)
- Recent data
- User preferences

## Configuration

Create `lib/config/api_config.dart`:

```dart
class ApiConfig {
  static const String baseUrl = 'http://localhost:8080/api';
  static const Duration timeout = Duration(seconds: 30);
}
```

## Testing

```bash
flutter test
flutter test --coverage
```

## Build & Release

### Android
```bash
flutter build apk
flutter build appbundle
```

### iOS
```bash
flutter build ios
```

## Pubspec Dependencies

```yaml
dependencies:
  flutter:
    sdk: flutter
  http: ^0.13.0
  provider: ^6.0.0
  fl_chart: ^0.60.0
  shared_preferences: ^2.0.0
  dio: ^5.0.0
  intl: ^0.18.0
```

## Performance Optimization

- Lazy loading
- Image caching
- Efficient state management
- Minimal widget rebuilds
- Database indexing

## Next Steps

1. Setup Flutter project
2. Create app screens
3. Implement API integration
4. Add state management
5. Implement local caching
6. Test all screens
7. Build and release

**Estimated Duration**: Phase 6 (1.5 weeks)

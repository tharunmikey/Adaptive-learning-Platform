# Frontend - React Web Application

## Overview

React.js web application for the Adaptive Learning Platform with dashboards for students, teachers, and administrators.

## Status

**Phase**: Phase 3 (TODO) ⏳

## Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── Dashboard/
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── TeacherDashboard.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── Analytics/
│   │   │   ├── Charts.jsx
│   │   │   └── Reports.jsx
│   │   ├── Common/
│   │   │   ├── Navigation.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   └── Layout/
│   │       └── MainLayout.jsx
│   ├── pages/
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   ├── App.js
│   └── index.js
├── public/
├── package.json
└── README.md
```

## Technology Stack

- **React**: 18.x
- **React Router**: Navigation
- **Redux**: State management
- **Axios**: HTTP client
- **Recharts**: Data visualization
- **Tailwind CSS**: Styling

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn
- Backend API running (localhost:8080)

### Installation

1. Navigate to frontend folder
2. Run: `npm install`
3. Run: `npm start`
4. App available at: `http://localhost:3000`

## Phase 3 Tasks

- [ ] Setup React project structure
- [ ] Create authentication components
- [ ] Build student dashboard
- [ ] Build teacher dashboard
- [ ] Build admin dashboard
- [ ] Implement data visualization
- [ ] Create navigation/layout
- [ ] Add state management
- [ ] Integrate with backend APIs
- [ ] Implement error handling
- [ ] Add loading states
- [ ] Test all pages

## Key Features

### Student Dashboard
- Performance overview
- Enrolled courses
- Assessment results
- Attendance tracking
- Performance predictions
- Personalized recommendations
- Learning gaps analysis

### Teacher Dashboard
- Student list
- Class analytics
- Assessment management
- Attendance tracking
- At-risk student identification
- Performance analysis

### Admin Dashboard
- User management
- Course management
- System analytics
- Blockchain verification
- Overall statistics

## API Integration

Backend API endpoints: `http://localhost:8080/api`

See [API_DOCUMENTATION.md](../docs/API_DOCUMENTATION.md) for details.

## State Management

Redux store structure:
```
{
  auth: { user, token, isAuthenticated },
  student: { profile, dashboard, predictions },
  teacher: { students, analytics },
  ui: { loading, error, notifications }
}
```

## Styling

Tailwind CSS configuration with:
- Responsive design
- Dark/light mode support
- Consistent color scheme
- Professional UI components

## Testing

```bash
npm test
npm run build
```

## Environment Variables

Create `.env` file:
```
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_AI_SERVICE_URL=http://localhost:8000
REACT_APP_BLOCKCHAIN_RPC=http://localhost:8545
```

## Next Steps

1. Setup project and dependencies
2. Create authentication pages
3. Build dashboard components
4. Implement state management
5. Integrate with backend APIs
6. Add data visualization
7. Test all features

**Estimated Duration**: Phase 3 (1 week)

import React, { useState } from 'react'
import { Routes, Route, Navigate, useNavigate, Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

// Public Pages
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'

// Student Portal Pages
import StudentDashboard from './pages/StudentDashboard'
import StudentProfile from './pages/StudentProfile'
import StudentAttendance from './pages/StudentAttendance'
import StudentAssessments from './pages/StudentAssessments'
import StudentAnalytics from './pages/StudentAnalytics'
import StudentLearningGaps from './pages/StudentLearningGaps'
import StudentRecommendations from './pages/StudentRecommendations'
import StudentAIAssistant from './pages/StudentAIAssistant'
import StudentDeepLearning from './pages/StudentDeepLearning'

// Teacher Portal Pages
import TeacherDashboard from './pages/TeacherDashboard'
import TeacherStudents from './pages/TeacherStudents'
import TeacherAttendance from './pages/TeacherAttendance'
import TeacherAssessments from './pages/TeacherAssessments'
import TeacherDeepLearning from './pages/TeacherDeepLearning'
import TeacherDocuments from './pages/TeacherDocuments'

// Admin Portal Pages
import AdminDashboard from './pages/AdminDashboard'
import AdminUsers from './pages/AdminUsers'
import AdminCourses from './pages/AdminCourses'
import AdminSystemHealth from './pages/AdminSystemHealth'

function MainLayout({ user, onSignOut }) {
  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-app)' }}>
      <Navbar user={user} onSignOut={onSignOut} />
      <div className="app-layout" style={{ flex: 1, display: 'flex' }}>
        <Sidebar role={user?.role} />
        <main className="main-content" style={{ flex: 1, minWidth: 0, overflowY: 'auto' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

// Protected Route Guard for Role-Based Access Control
function RoleGuard({ user, allowedRoles, children }) {
  if (!user) return <Navigate to="/login" replace />
  const currentRole = (user.role || 'STUDENT').toUpperCase()
  if (!allowedRoles.includes(currentRole)) {
    if (currentRole === 'TEACHER') return <Navigate to="/teacher/dashboard" replace />
    if (currentRole === 'ADMIN') return <Navigate to="/admin/dashboard" replace />
    return <Navigate to="/student/dashboard" replace />
  }
  return children
}

export default function App() {
  const navigate = useNavigate()
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('alp_user')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed && typeof parsed === 'object' && parsed.email) {
          return {
            ...parsed,
            role: (parsed.role || 'STUDENT').toUpperCase()
          }
        }
      }
    } catch (e) {
      console.warn('Failed parsing stored session', e)
    }
    return null
  })

  const handleSignOut = () => {
    localStorage.removeItem('alp_token')
    localStorage.removeItem('alp_user')
    setUser(null)
    navigate('/login')
  }

  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login onLoginSuccess={(u) => setUser(u)} />} />

      {/* Authenticated Portals with Role-Based Access Control */}
      <Route element={<MainLayout user={user} onSignOut={handleSignOut} />}>
        {/* Student Dedicated Routes */}
        <Route path="/student/dashboard" element={
          <RoleGuard user={user} allowedRoles={['STUDENT', 'ADMIN']}>
            <StudentDashboard user={user} />
          </RoleGuard>
        } />
        <Route path="/student/profile" element={
          <RoleGuard user={user} allowedRoles={['STUDENT', 'ADMIN']}>
            <StudentProfile user={user} />
          </RoleGuard>
        } />
        <Route path="/student/attendance" element={
          <RoleGuard user={user} allowedRoles={['STUDENT', 'ADMIN']}>
            <StudentAttendance user={user} />
          </RoleGuard>
        } />
        <Route path="/student/assessments" element={
          <RoleGuard user={user} allowedRoles={['STUDENT', 'ADMIN']}>
            <StudentAssessments user={user} />
          </RoleGuard>
        } />
        <Route path="/student/deep-learning" element={
          <RoleGuard user={user} allowedRoles={['STUDENT', 'ADMIN']}>
            <StudentDeepLearning user={user} />
          </RoleGuard>
        } />
        <Route path="/student/analytics" element={
          <RoleGuard user={user} allowedRoles={['STUDENT', 'ADMIN']}>
            <StudentAnalytics user={user} />
          </RoleGuard>
        } />
        <Route path="/student/learning-gaps" element={
          <RoleGuard user={user} allowedRoles={['STUDENT', 'ADMIN']}>
            <StudentLearningGaps user={user} />
          </RoleGuard>
        } />
        <Route path="/student/recommendations" element={
          <RoleGuard user={user} allowedRoles={['STUDENT', 'ADMIN']}>
            <StudentRecommendations user={user} />
          </RoleGuard>
        } />
        <Route path="/student/ai-assistant" element={
          <RoleGuard user={user} allowedRoles={['STUDENT', 'ADMIN']}>
            <StudentAIAssistant user={user} />
          </RoleGuard>
        } />

        {/* Teacher Dedicated Routes */}
        <Route path="/teacher/dashboard" element={
          <RoleGuard user={user} allowedRoles={['TEACHER', 'ADMIN']}>
            <TeacherDashboard user={user} />
          </RoleGuard>
        } />
        <Route path="/teacher/students" element={
          <RoleGuard user={user} allowedRoles={['TEACHER', 'ADMIN']}>
            <TeacherStudents user={user} />
          </RoleGuard>
        } />
        <Route path="/teacher/attendance" element={
          <RoleGuard user={user} allowedRoles={['TEACHER', 'ADMIN']}>
            <TeacherAttendance user={user} />
          </RoleGuard>
        } />
        <Route path="/teacher/assessments" element={
          <RoleGuard user={user} allowedRoles={['TEACHER', 'ADMIN']}>
            <TeacherAssessments user={user} />
          </RoleGuard>
        } />
        <Route path="/teacher/deep-learning" element={
          <RoleGuard user={user} allowedRoles={['TEACHER', 'ADMIN']}>
            <TeacherDeepLearning user={user} />
          </RoleGuard>
        } />
        <Route path="/teacher/documents" element={
          <RoleGuard user={user} allowedRoles={['TEACHER', 'ADMIN']}>
            <TeacherDocuments user={user} />
          </RoleGuard>
        } />

        {/* Admin Dedicated Routes */}
        <Route path="/admin/dashboard" element={
          <RoleGuard user={user} allowedRoles={['ADMIN']}>
            <AdminDashboard user={user} />
          </RoleGuard>
        } />
        <Route path="/admin/users" element={
          <RoleGuard user={user} allowedRoles={['ADMIN']}>
            <AdminUsers user={user} />
          </RoleGuard>
        } />
        <Route path="/admin/courses" element={
          <RoleGuard user={user} allowedRoles={['ADMIN']}>
            <AdminCourses user={user} />
          </RoleGuard>
        } />
        <Route path="/admin/system-health" element={
          <RoleGuard user={user} allowedRoles={['ADMIN']}>
            <AdminSystemHealth user={user} />
          </RoleGuard>
        } />

        {/* Dynamic Fallback depending on user role */}
        <Route path="*" element={
          user?.role === 'TEACHER'
            ? <Navigate to="/teacher/dashboard" replace />
            : user?.role === 'ADMIN'
            ? <Navigate to="/admin/dashboard" replace />
            : <Navigate to="/student/dashboard" replace />
        } />
      </Route>
    </Routes>
  )
}

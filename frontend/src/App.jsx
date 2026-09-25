import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate, Outlet } from 'react-router-dom'
import Navbar, { DEMO_ACCOUNTS } from './components/Navbar'
import Sidebar from './components/Sidebar'

// Pages
import Login from './pages/Login'
import StudentDashboard from './pages/StudentDashboard'
import StudentProfile from './pages/StudentProfile'
import StudentAttendance from './pages/StudentAttendance'
import StudentAssessments from './pages/StudentAssessments'
import StudentAnalytics from './pages/StudentAnalytics'
import StudentLearningGaps from './pages/StudentLearningGaps'
import StudentRecommendations from './pages/StudentRecommendations'
import StudentAIAssistant from './pages/StudentAIAssistant'
import TeacherDashboard from './pages/TeacherDashboard'
import TeacherStudents from './pages/TeacherStudents'
import TeacherDocuments from './pages/TeacherDocuments'
import AdminDashboard from './pages/AdminDashboard'
import AdminUsers from './pages/AdminUsers'

import { login } from './services/api'

function MainLayout({ user, onRoleSwitch, onSignOut }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-app)' }}>
      <Navbar user={user} onRoleSwitch={onRoleSwitch} onSignOut={onSignOut} />
      <div className="app-layout" style={{ flex: 1, display: 'flex' }}>
        <Sidebar role={user?.role} />
        <main className="main-content" style={{ flex: 1, minWidth: 0, overflowY: 'auto' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default function App() {
  const navigate = useNavigate()
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('alp_user')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed && typeof parsed === 'object') {
          const role = (parsed.role || 'STUDENT').toUpperCase()
          const demo = DEMO_ACCOUNTS[role] || DEMO_ACCOUNTS.STUDENT
          return {
            ...demo,
            ...parsed,
            role,
            id: parsed.id || parsed.userId || demo.id
          }
        }
      }
    } catch (e) {
      console.warn('Failed parsing cached user', e)
    }
    return DEMO_ACCOUNTS.STUDENT
  })

  // Ensure token is synced
  useEffect(() => {
    const token = localStorage.getItem('alp_token')
    if (!token && user) {
      const roleKey = (user.role || 'STUDENT').toUpperCase()
      const demo = DEMO_ACCOUNTS[roleKey] || DEMO_ACCOUNTS.STUDENT
      login({ email: demo.email, password: demo.password })
        .then(res => {
          if (res?.data?.data?.token) {
            localStorage.setItem('alp_token', res.data.data.token)
          }
        })
        .catch(() => {})
    }
  }, [user])

  const handleRoleSwitch = async (roleKey) => {
    const demo = DEMO_ACCOUNTS[roleKey]
    try {
      const res = await login({ email: demo.email, password: demo.password })
      const authUser = res?.data?.data
      if (authUser?.token) {
        localStorage.setItem('alp_token', authUser.token)
        const fullUser = { ...demo, ...authUser, role: roleKey }
        localStorage.setItem('alp_user', JSON.stringify(fullUser))
        setUser(fullUser)
        return
      }
    } catch (e) {
      console.warn('Backend login fallback on role switch', e)
    }
    const fallbackUser = { ...demo, role: roleKey }
    localStorage.setItem('alp_user', JSON.stringify(fallbackUser))
    setUser(fallbackUser)
  }

  const handleSignOut = () => {
    localStorage.removeItem('alp_token')
    localStorage.removeItem('alp_user')
    setUser(null)
    navigate('/login')
  }

  const getHomeRedirect = (u) => {
    if (!u) return '/login'
    const role = (u.role || 'STUDENT').toUpperCase()
    if (role === 'TEACHER') return '/teacher/dashboard'
    if (role === 'ADMIN') return '/admin/dashboard'
    return '/student/dashboard'
  }

  return (
    <Routes>
      <Route path="/login" element={<Login onLoginSuccess={(u) => setUser(u)} />} />

      <Route element={<MainLayout user={user} onRoleSwitch={handleRoleSwitch} onSignOut={handleSignOut} />}>
        {/* Student Routes */}
        <Route path="/student/dashboard" element={<StudentDashboard user={user} />} />
        <Route path="/student/profile" element={<StudentProfile user={user} />} />
        <Route path="/student/attendance" element={<StudentAttendance user={user} />} />
        <Route path="/student/assessments" element={<StudentAssessments user={user} />} />
        <Route path="/student/analytics" element={<StudentAnalytics user={user} />} />
        <Route path="/student/learning-gaps" element={<StudentLearningGaps user={user} />} />
        <Route path="/student/recommendations" element={<StudentRecommendations user={user} />} />
        <Route path="/student/ai-assistant" element={<StudentAIAssistant user={user} />} />

        {/* Teacher Routes */}
        <Route path="/teacher/dashboard" element={<TeacherDashboard user={user} />} />
        <Route path="/teacher/students" element={<TeacherStudents user={user} />} />
        <Route path="/teacher/documents" element={<TeacherDocuments user={user} />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard user={user} />} />
        <Route path="/admin/users" element={<AdminUsers user={user} />} />

        {/* Fallback & Root redirects */}
        <Route path="/" element={<Navigate to={getHomeRedirect(user)} replace />} />
        <Route path="*" element={<Navigate to={getHomeRedirect(user)} replace />} />
      </Route>
    </Routes>
  )
}

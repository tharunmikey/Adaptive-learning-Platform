import React from 'react'
import { useNavigate } from 'react-router-dom'

export const DEMO_ACCOUNTS = {
  STUDENT: { email: 'student001@alp.edu', password: 'password123', name: 'Aarav Kumar (Student)', role: 'STUDENT', id: 7 },
  TEACHER: { email: 'dr.sharma@alp.edu', password: 'password123', name: 'Dr. Rajesh Sharma (Faculty)', role: 'TEACHER', id: 2 },
  ADMIN: { email: 'admin@alp.edu', password: 'password123', name: 'Dean Office (Admin)', role: 'ADMIN', id: 1 }
}

export default function Navbar({ user, onRoleSwitch, onSignOut }) {
  const navigate = useNavigate()
  const role = (user?.role || 'STUDENT').toUpperCase()
  const displayName = user?.name || user?.email?.split('@')[0] || 'User'

  const handleRoleClick = (roleKey) => {
    onRoleSwitch(roleKey)
    if (roleKey === 'STUDENT') navigate('/student/dashboard')
    else if (roleKey === 'TEACHER') navigate('/teacher/dashboard')
    else if (roleKey === 'ADMIN') navigate('/admin/dashboard')
  }

  return (
    <header className="navbar">
      <div className="nav-brand">
        <div className="nav-brand-logo">ALP</div>
        <div className="nav-brand-text">
          <h1>Adaptive Learning Platform</h1>
          <p>PRJ_646 · AI Analytics · RAG Assistant · Blockchain</p>
        </div>
      </div>

      <div className="nav-right">
        {/* Quick Demo Switcher */}
        <div className="demo-role-pills" title="Quick switch demo personas">
          <button
            className={`role-pill-btn ${role === 'STUDENT' ? 'active' : ''}`}
            onClick={() => handleRoleClick('STUDENT')}
          >
            👨‍🎓 Student
          </button>
          <button
            className={`role-pill-btn ${role === 'TEACHER' ? 'active' : ''}`}
            onClick={() => handleRoleClick('TEACHER')}
          >
            👩‍🏫 Teacher
          </button>
          <button
            className={`role-pill-btn ${role === 'ADMIN' ? 'active' : ''}`}
            onClick={() => handleRoleClick('ADMIN')}
          >
            🏛️ Admin
          </button>
        </div>

        {user && (
          <div className="user-profile-badge">
            <div className="user-avatar">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
              <span className="user-name">{displayName}</span>
              <span className="user-role-tag">{role}</span>
            </div>
            <button className="btn-signout-nav" onClick={onSignOut}>
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

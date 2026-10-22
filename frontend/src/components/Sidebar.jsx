import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar({ role = 'STUDENT' }) {
  const normRole = (role || 'STUDENT').toUpperCase()

  return (
    <aside className="sidebar">
      <nav className="sidebar-menu">
        {normRole === 'STUDENT' && (
          <>
            <span className="sidebar-section-label">Academic Portal</span>
            <NavLink to="/student/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">📊</span>
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/student/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">👤</span>
              <span>My Profile</span>
            </NavLink>
            <NavLink to="/student/attendance" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">📅</span>
              <span>Attendance</span>
            </NavLink>
            <NavLink to="/student/assessments" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">📝</span>
              <span>Assessments</span>
            </NavLink>

            <span className="sidebar-section-label" style={{ marginTop: '0.75rem' }}>AI & Deep Learning</span>
            <NavLink to="/student/deep-learning" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">🧠</span>
              <span>Deep Learning Simulator</span>
            </NavLink>
            <NavLink to="/student/analytics" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">📈</span>
              <span>Analytics & Prediction</span>
            </NavLink>
            <NavLink to="/student/learning-gaps" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">🎯</span>
              <span>Learning Gaps</span>
            </NavLink>
            <NavLink to="/student/recommendations" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">💡</span>
              <span>Recommendations</span>
            </NavLink>
            <NavLink to="/student/ai-assistant" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">🤖</span>
              <span>AI Learning Assistant</span>
            </NavLink>
          </>
        )}

        {normRole === 'TEACHER' && (
          <>
            <span className="sidebar-section-label">Faculty Workspace</span>
            <NavLink to="/teacher/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">👨‍🏫</span>
              <span>Class Overview</span>
            </NavLink>
            <NavLink to="/teacher/students" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">👥</span>
              <span>Student Management</span>
            </NavLink>
            <NavLink to="/teacher/attendance" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">📅</span>
              <span>Attendance Register</span>
            </NavLink>
            <NavLink to="/teacher/assessments" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">📝</span>
              <span>Assessments & Grading</span>
            </NavLink>

            <span className="sidebar-section-label" style={{ marginTop: '0.75rem' }}>AI & Intelligence</span>
            <NavLink to="/teacher/deep-learning" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">🧠</span>
              <span>Cohort Deep Learning</span>
            </NavLink>
            <NavLink to="/teacher/documents" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">📚</span>
              <span>Knowledge Base & PDFs</span>
            </NavLink>
            <NavLink to="/student/ai-assistant" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">🤖</span>
              <span>AI Teaching Studio</span>
            </NavLink>
          </>
        )}

        {normRole === 'ADMIN' && (
          <>
            <span className="sidebar-section-label">Governance Portal</span>
            <NavLink to="/admin/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">🏛️</span>
              <span>Institutional Overview</span>
            </NavLink>
            <NavLink to="/admin/users" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">👥</span>
              <span>User Administration</span>
            </NavLink>
            <NavLink to="/admin/courses" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">📖</span>
              <span>Curriculum & Courses</span>
            </NavLink>
            <NavLink to="/admin/system-health" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">🖥️</span>
              <span>Infrastructure & DB</span>
            </NavLink>
            <NavLink to="/teacher/documents" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="link-icon">📚</span>
              <span>Document Repository</span>
            </NavLink>
          </>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="system-status-indicator">
          <span className="status-dot" />
          <span>MySQL & AI Engines Online</span>
        </div>
      </div>
    </aside>
  )
}

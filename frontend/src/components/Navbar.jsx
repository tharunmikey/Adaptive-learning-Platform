import React from 'react'

export default function Navbar({ user, onSignOut }) {
  const role = (user?.role || 'STUDENT').toUpperCase()
  const displayName = user?.name || user?.firstName ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : (user?.email?.split('@')[0] || 'User')

  return (
    <header className="navbar">
      <div className="nav-brand">
        <div className="nav-brand-logo">ALP</div>
        <div className="nav-brand-text">
          <h1>Adaptive Learning Platform</h1>
          <p>Intelligent Adaptive Learning System</p>
        </div>
      </div>

      <div className="nav-right">
        {/* Dedicated Portal Badge */}
        <div className={`portal-indicator ${role.toLowerCase()}`}>
          <span className="portal-indicator-dot"></span>
          <span className="portal-indicator-icon">
            {role === 'TEACHER' ? '👩‍🏫' : role === 'ADMIN' ? '🏛️' : '🎓'}
          </span>
          <span className="portal-indicator-text">
            {role === 'TEACHER' ? 'Faculty Portal' : role === 'ADMIN' ? 'Admin Console' : 'Student Portal'}
          </span>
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

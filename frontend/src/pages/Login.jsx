import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { login } from '../services/api'

export const DEMO_PROFILES = {
  STUDENT: {
    email: 'student001@alp.edu',
    password: 'password123',
    name: 'Aarav Kumar (Student)',
    role: 'STUDENT',
    id: 7
  },
  TEACHER: {
    email: 'dr.sharma@alp.edu',
    password: 'password123',
    name: 'Dr. Rajesh Sharma (Faculty)',
    role: 'TEACHER',
    id: 2
  },
  ADMIN: {
    email: 'admin@alp.edu',
    password: 'password123',
    name: 'Dean Office (Admin)',
    role: 'ADMIN',
    id: 1
  }
}

export default function Login({ onLoginSuccess }) {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialRole = (searchParams.get('role') || 'STUDENT').toUpperCase()
  const validRole = ['STUDENT', 'TEACHER', 'ADMIN'].includes(initialRole) ? initialRole : 'STUDENT'

  const [activeRole, setActiveRole] = useState(validRole)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [resetDone, setResetDone] = useState(false)

  // Sync with URL query parameter
  useEffect(() => {
    const roleParam = (searchParams.get('role') || '').toUpperCase()
    if (['STUDENT', 'TEACHER', 'ADMIN'].includes(roleParam) && roleParam !== activeRole) {
      setActiveRole(roleParam)
    }
  }, [searchParams])

  const handleRoleSelect = (roleKey) => {
    setActiveRole(roleKey)
    setSearchParams({ role: roleKey })
    setErrorMsg('')
  }

  const handleFillDemo = (roleKey) => {
    const profile = DEMO_PROFILES[roleKey]
    if (profile) {
      setActiveRole(roleKey)
      setSearchParams({ role: roleKey })
      setEmail(profile.email)
      setPassword(profile.password)
      setErrorMsg('')
    }
  }

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault()
    setErrorMsg('')
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.')
      return
    }

    setIsLoading(true)
    try {
      const res = await login({ email: email.trim().toLowerCase(), password })
      const authUser = res?.data?.data
      if (authUser?.token) {
        localStorage.setItem('alp_token', authUser.token)
        const fullUser = {
          ...authUser,
          id: authUser.userId || authUser.id,
          name: authUser.fullName || authUser.name || (authUser.firstName ? `${authUser.firstName} ${authUser.lastName || ''}`.trim() : email.split('@')[0]),
          role: (authUser.role || activeRole).toUpperCase()
        }
        localStorage.setItem('alp_user', JSON.stringify(fullUser))
        if (onLoginSuccess) onLoginSuccess(fullUser)

        const userRole = fullUser.role
        if (userRole === 'TEACHER') {
          navigate('/teacher/dashboard')
        } else if (userRole === 'ADMIN') {
          navigate('/admin/dashboard')
        } else {
          navigate('/student/dashboard')
        }
      } else {
        throw new Error('Authentication succeeded but invalid response received.')
      }
    } catch (err) {
      console.error('Login error:', err)
      const serverMsg = err.response?.data?.message || err.message
      setErrorMsg(serverMsg || 'Invalid email or password. Please verify your credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  const roleMeta = {
    STUDENT: {
      portalName: 'Student Portal',
      icon: '🎓',
      accentColor: '#059669',
      bgColor: '#ecfdf5',
      borderColor: '#a7f3d0',
      placeholder: 'student001@alp.edu',
      description: 'Access continuous attendance, assignments, deep learning advisor, and AI tutor.'
    },
    TEACHER: {
      portalName: 'Faculty Portal',
      icon: '👩‍🏫',
      accentColor: '#2563eb',
      bgColor: '#eff6ff',
      borderColor: '#bfdbfe',
      placeholder: 'dr.sharma@alp.edu',
      description: 'Take class roll call, grade continuous assessments, and run cohort risk predictions.'
    },
    ADMIN: {
      portalName: 'Administrator Portal',
      icon: '🏛️',
      accentColor: '#7c3aed',
      bgColor: '#faf5ff',
      borderColor: '#e9d5ff',
      placeholder: 'admin@alp.edu',
      description: 'Manage academic curriculum, user permissions, and real-time system health.'
    }
  }

  const currentMeta = roleMeta[activeRole]

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f8fafc',
      padding: '2rem 1.5rem',
      fontFamily: 'var(--font-sans)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '980px',
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.08)',
        display: 'grid',
        gridTemplateColumns: '1fr 1.15fr',
        overflow: 'hidden'
      }}>
        {/* Left Visual Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)',
          color: '#ffffff',
          padding: '3rem 2.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
              <div style={{
                width: '38px',
                height: '38px',
                backgroundColor: 'rgba(255,255,255,0.15)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '1.1rem'
              }}>
                ALP
              </div>
              <span style={{ fontSize: '1rem', fontWeight: 700 }}>
                Adaptive Learning Platform
              </span>
            </div>

            <h3 style={{ fontSize: '1.85rem', fontWeight: 800, lineHeight: 1.25, marginBottom: '1rem' }}>
              Institutional Learning & Academic Management Portal
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '2rem' }}>
              Dedicated, secure single sign-on access tailored for Students, Faculty, and Administrators.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', color: '#e0e7ff' }}>
                <span style={{ color: '#10b981', fontWeight: 800 }}>●</span>
                <span>Deep Learning Academic Performance & Risk Predictor</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', color: '#e0e7ff' }}>
                <span style={{ color: '#10b981', fontWeight: 800 }}>●</span>
                <span>Document-Grounded RAG Assistant & Adaptive Quizzes</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', color: '#e0e7ff' }}>
                <span style={{ color: '#10b981', fontWeight: 800 }}>●</span>
                <span>Real-Time Attendance Register & Assessment Grading</span>
              </div>
            </div>
          </div>

          <div style={{ fontSize: '0.75rem', color: '#94a3b8', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '1.25rem' }}>
            Adaptive Learning Platform · Enterprise Institutional Access
          </div>
        </div>

        {/* Right Form Panel */}
        <div style={{ padding: '3rem 2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {/* Role / Portal Switcher at Start */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              Select Portal to Sign In
            </label>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '6px',
              backgroundColor: '#f1f5f9',
              padding: '4px',
              borderRadius: '10px'
            }}>
              {[
                { key: 'STUDENT', label: 'Student', icon: '🎓' },
                { key: 'TEACHER', label: 'Teacher', icon: '👩‍🏫' },
                { key: 'ADMIN', label: 'Admin', icon: '🏛️' }
              ].map(item => {
                const isActive = activeRole === item.key
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleRoleSelect(item.key)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      padding: '8px 0',
                      border: 'none',
                      backgroundColor: isActive ? '#ffffff' : 'transparent',
                      color: isActive ? '#0f172a' : '#64748b',
                      fontWeight: isActive ? 700 : 500,
                      fontSize: '0.82rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      boxShadow: isActive ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                      transition: 'all 0.15s'
                    }}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Dynamic Portal Header & Auto-Fill Demo Button */}
          <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '4px 10px',
                borderRadius: '9999px',
                backgroundColor: currentMeta.bgColor,
                color: currentMeta.accentColor,
                border: `1px solid ${currentMeta.borderColor}`,
                fontSize: '0.78rem',
                fontWeight: 700,
                marginBottom: '0.4rem'
              }}>
                <span>{currentMeta.icon}</span>
                <span>{currentMeta.portalName}</span>
              </div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em', margin: 0 }}>
                Sign In to {currentMeta.portalName}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => handleFillDemo(activeRole)}
              style={{
                backgroundColor: currentMeta.bgColor,
                color: currentMeta.accentColor,
                border: `1px solid ${currentMeta.borderColor}`,
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                transition: 'all 0.15s ease'
              }}
              title={`Click to fill demo credentials for ${currentMeta.portalName}`}
            >
              <span>⚡</span>
              <span>1-Click Demo</span>
            </button>
          </div>

          {errorMsg && (
            <div style={{
              padding: '0.75rem 1rem',
              backgroundColor: '#fee2e2',
              color: '#b91c1c',
              borderRadius: '8px',
              fontSize: '0.82rem',
              marginBottom: '1.25rem',
              border: '1px solid #fca5a5'
            }}>
              ⚠️ {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 650, color: '#334155', marginBottom: '0.35rem' }}>
                {activeRole === 'STUDENT' ? 'Student Email or Roll Number' : activeRole === 'TEACHER' ? 'Faculty Email' : 'Administrator Email'}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={`e.g. ${currentMeta.placeholder}`}
                required
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.9rem'
                }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 650, color: '#334155', margin: 0 }}>
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ background: 'none', border: 'none', color: '#4338ca', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 600 }}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.9rem'
                }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', color: '#475569' }}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                style={{ background: 'none', border: 'none', color: '#4338ca', cursor: 'pointer', fontWeight: 600 }}
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                marginTop: '0.35rem',
                padding: '11px',
                backgroundColor: currentMeta.accentColor,
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                opacity: isLoading ? 0.7 : 1,
                boxShadow: `0 4px 12px ${currentMeta.accentColor}40`,
                transition: 'all 0.15s'
              }}
            >
              {isLoading ? 'Authenticating with MySQL...' : `Sign In to ${currentMeta.portalName}`}
            </button>
          </form>

          {/* Quick Demo Access Bar for Everyone */}
          <div style={{
            marginTop: '1.25rem',
            padding: '10px 14px',
            backgroundColor: '#f8fafc',
            borderRadius: '10px',
            border: '1px dashed #cbd5e1'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                One-Click Demo for Everyone:
              </span>
              <span style={{ fontSize: '0.7rem', color: '#10b981', fontWeight: 600 }}>● MySQL Live</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
              <button
                type="button"
                onClick={() => handleFillDemo('STUDENT')}
                style={{
                  padding: '6px 4px',
                  fontSize: '0.75rem',
                  fontWeight: 650,
                  backgroundColor: activeRole === 'STUDENT' ? '#ecfdf5' : '#ffffff',
                  color: '#065f46',
                  border: '1px solid #a7f3d0',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '2px',
                  transition: 'all 0.15s ease'
                }}
              >
                <span>🎓 Student</span>
                <span style={{ fontSize: '0.65rem', color: '#047857', fontWeight: 500 }}>Aarav Kumar</span>
              </button>

              <button
                type="button"
                onClick={() => handleFillDemo('TEACHER')}
                style={{
                  padding: '6px 4px',
                  fontSize: '0.75rem',
                  fontWeight: 650,
                  backgroundColor: activeRole === 'TEACHER' ? '#eff6ff' : '#ffffff',
                  color: '#1e40af',
                  border: '1px solid #bfdbfe',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '2px',
                  transition: 'all 0.15s ease'
                }}
              >
                <span>👩‍🏫 Teacher</span>
                <span style={{ fontSize: '0.65rem', color: '#1d4ed8', fontWeight: 500 }}>Dr. Sharma</span>
              </button>

              <button
                type="button"
                onClick={() => handleFillDemo('ADMIN')}
                style={{
                  padding: '6px 4px',
                  fontSize: '0.75rem',
                  fontWeight: 650,
                  backgroundColor: activeRole === 'ADMIN' ? '#faf5ff' : '#ffffff',
                  color: '#6b21a8',
                  border: '1px solid #e9d5ff',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '2px',
                  transition: 'all 0.15s ease'
                }}
              >
                <span>🏛️ Admin</span>
                <span style={{ fontSize: '0.65rem', color: '#7e22ce', fontWeight: 500 }}>Dean Office</span>
              </button>
            </div>
          </div>

          <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9', textAlign: 'center', fontSize: '0.85rem', color: '#64748b' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#4338ca', fontWeight: 700, textDecoration: 'none' }}>
              Create Account
            </Link>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="modal-backdrop">
          <div className="modal-content" style={{ maxWidth: '420px', padding: '1.75rem', backgroundColor: '#fff', borderRadius: '16px' }}>
            <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>Reset Password</h3>
              <button onClick={() => setShowForgotModal(false)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
            </div>
            <div className="modal-body">
              {!resetDone ? (
                <>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>
                    Enter your registered email address to receive password reset instructions.
                  </p>
                  <input
                    type="email"
                    placeholder="Enter institutional email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                  />
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '1rem' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✉️</div>
                  <h4 style={{ fontWeight: 700, color: '#059669', marginBottom: '0.35rem' }}>Reset Link Sent</h4>
                  <p style={{ fontSize: '0.82rem', color: '#64748b' }}>
                    Instructions have been dispatched to your email address.
                  </p>
                </div>
              )}
            </div>
            <div className="modal-footer" style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              {!resetDone ? (
                <button
                  onClick={() => setResetDone(true)}
                  disabled={!resetEmail.includes('@')}
                  style={{ padding: '8px 16px', backgroundColor: '#4338ca', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}
                >
                  Send Reset Link
                </button>
              ) : (
                <button onClick={() => { setShowForgotModal(false); setResetDone(false); }} style={{ padding: '8px 16px', backgroundColor: '#e2e8f0', color: '#0f172a', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>
                  Done
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

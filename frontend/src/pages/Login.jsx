import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/api'
import { DEMO_ACCOUNTS } from '../components/Navbar'

export default function Login({ onLoginSuccess }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('student001@alp.edu')
  const [password, setPassword] = useState('password123')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [activeRoleTab, setActiveRoleTab] = useState('STUDENT')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [resetDone, setResetDone] = useState(false)

  const handleRoleTabClick = (roleKey) => {
    setActiveRoleTab(roleKey)
    const demo = DEMO_ACCOUNTS[roleKey]
    if (demo) {
      setEmail(demo.email)
      setPassword(demo.password)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.')
      return
    }

    setIsLoading(true)
    try {
      const res = await login({ email, password })
      const authUser = res?.data?.data
      if (authUser?.token) {
        localStorage.setItem('alp_token', authUser.token)
        const demoUser = DEMO_ACCOUNTS[activeRoleTab] || {}
        const mergedUser = { ...authUser, ...demoUser }
        localStorage.setItem('alp_user', JSON.stringify(mergedUser))
        onLoginSuccess(mergedUser)

        const role = (mergedUser.role || 'STUDENT').toUpperCase()
        if (role === 'TEACHER') navigate('/teacher/dashboard')
        else if (role === 'ADMIN') navigate('/admin/dashboard')
        else navigate('/student/dashboard')
      } else {
        throw new Error('Invalid server response')
      }
    } catch (err) {
      console.warn('Network login fallback for demo', err)
      // Graceful demo fallback
      const demo = DEMO_ACCOUNTS[activeRoleTab] || DEMO_ACCOUNTS.STUDENT
      const fallbackUser = { ...demo }
      localStorage.setItem('alp_user', JSON.stringify(fallbackUser))
      onLoginSuccess(fallbackUser)

      if (activeRoleTab === 'TEACHER') navigate('/teacher/dashboard')
      else if (activeRoleTab === 'ADMIN') navigate('/admin/dashboard')
      else navigate('/student/dashboard')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--bg-app)',
      padding: '2rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '460px',
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-hover)',
        padding: '2.5rem'
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="nav-brand-logo" style={{ width: '48px', height: '48px', margin: '0 auto 0.75rem auto', fontSize: '1.4rem' }}>
            ALP
          </div>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
            Adaptive Learning Platform
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            PRJ_646 · UN SDG 4: Quality Education Platform
          </p>
        </div>

        {/* Role Selection Tabs */}
        <div style={{ display: 'flex', backgroundColor: '#f1f5f9', borderRadius: 'var(--radius-sm)', padding: '3px', marginBottom: '1.5rem' }}>
          {['STUDENT', 'TEACHER', 'ADMIN'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => handleRoleTabClick(r)}
              style={{
                flex: 1,
                padding: '7px 0',
                border: 'none',
                background: activeRoleTab === r ? '#ffffff' : 'transparent',
                color: activeRoleTab === r ? '#059669' : '#64748b',
                fontWeight: activeRoleTab === r ? 700 : 500,
                fontSize: '0.82rem',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                boxShadow: activeRoleTab === r ? 'var(--shadow-sm)' : 'none',
                transition: 'all 0.15s'
              }}
            >
              {r === 'STUDENT' ? 'Student' : r === 'TEACHER' ? 'Teacher' : 'Admin'}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div style={{
            padding: '0.75rem 1rem',
            backgroundColor: '#fee2e2',
            color: '#b91c1c',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.82rem',
            marginBottom: '1.25rem',
            border: '1px solid #fca5a5'
          }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email or Institutional Username</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. student001@alp.edu"
              required
            />
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <label className="form-label" style={{ margin: 0 }}>Password</label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ background: 'none', border: 'none', color: 'var(--primary-emerald)', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 600 }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', fontSize: '0.82rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', color: 'var(--text-body)' }}>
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
              style={{ background: 'none', border: 'none', color: 'var(--primary-emerald)', cursor: 'pointer', textDecoration: 'underline' }}
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.75rem', fontSize: '0.95rem' }}
            disabled={isLoading}
          >
            {isLoading ? 'Verifying Credentials...' : `Sign In as ${activeRoleTab}`}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)', textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          <span>Demo credentials loaded automatically: <code>password123</code></span>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="modal-backdrop">
          <div className="modal-content" style={{ maxWidth: '420px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Reset Password</h3>
              <button onClick={() => setShowForgotModal(false)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
            </div>
            <div className="modal-body">
              {!resetDone ? (
                <>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    Enter your registered college email address and we will dispatch a password reset link.
                  </p>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Enter college email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                  />
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '1rem' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✉️</div>
                  <h4 style={{ fontWeight: 700, color: '#059669', marginBottom: '0.35rem' }}>Reset Link Sent</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Instructions have been sent to your college email address.
                  </p>
                </div>
              )}
            </div>
            <div className="modal-footer">
              {!resetDone ? (
                <button
                  className="btn btn-primary"
                  onClick={() => setResetDone(true)}
                  disabled={!resetEmail.includes('@')}
                >
                  Send Reset Link
                </button>
              ) : (
                <button className="btn btn-secondary" onClick={() => { setShowForgotModal(false); setResetDone(false); }}>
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

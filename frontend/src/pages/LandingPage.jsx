import React from 'react'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="landing-page-root" style={{ minHeight: '100vh', backgroundColor: '#f8fafc', color: '#0f172a', fontFamily: 'var(--font-sans)' }}>
      {/* 1. Header / Navigation */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid #e2e8f0',
        padding: '0.9rem 2.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            background: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 50%, #6366f1 100%)',
            color: '#fff',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: '1.25rem',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
          }}>
            ALP
          </div>
          <div>
            <h1 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.1, margin: 0 }}>
              Adaptive Learning Platform
            </h1>
            <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 500 }}>
              AI Analytics · RAG Assistant · Intelligent Education
            </span>
          </div>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <a href="#features" style={{ textDecoration: 'none', color: '#475569', fontSize: '0.88rem', fontWeight: 600 }}>Features</a>
          <a href="#how-it-works" style={{ textDecoration: 'none', color: '#475569', fontSize: '0.88rem', fontWeight: 600 }}>How It Works</a>
          <Link to="/student/ai-assistant" style={{ textDecoration: 'none', color: '#4f46e5', fontSize: '0.88rem', fontWeight: 700 }}>
            🤖 AI Assistant
          </Link>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Link to="/login?role=STUDENT" style={{
            textDecoration: 'none',
            color: '#065f46',
            backgroundColor: '#ecfdf5',
            fontSize: '0.82rem',
            fontWeight: 700,
            padding: '7px 12px',
            borderRadius: '8px',
            border: '1px solid #a7f3d0'
          }}>
            🎓 Student
          </Link>
          <Link to="/login?role=TEACHER" style={{
            textDecoration: 'none',
            color: '#1e40af',
            backgroundColor: '#eff6ff',
            fontSize: '0.82rem',
            fontWeight: 700,
            padding: '7px 12px',
            borderRadius: '8px',
            border: '1px solid #bfdbfe'
          }}>
            👩‍🏫 Teacher
          </Link>
          <Link to="/login?role=ADMIN" style={{
            textDecoration: 'none',
            color: '#6b21a8',
            backgroundColor: '#faf5ff',
            fontSize: '0.82rem',
            fontWeight: 700,
            padding: '7px 12px',
            borderRadius: '8px',
            border: '1px solid #e9d5ff'
          }}>
            🏛️ Admin
          </Link>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '5rem 2rem 4rem 2rem',
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '3.5rem',
        alignItems: 'center'
      }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '6px 14px',
            backgroundColor: '#eef2ff',
            color: '#4338ca',
            borderRadius: '9999px',
            fontSize: '0.82rem',
            fontWeight: 700,
            marginBottom: '1.5rem',
            border: '1px solid #c7d2fe'
          }}>
            <span>✨ Intelligent Educational Ecosystem</span>
            <span>·</span>
            <span>Deep Learning & RAG Powered</span>
          </div>

          <h2 style={{
            fontSize: '3.2rem',
            fontWeight: 850,
            color: '#0f172a',
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            marginBottom: '1.5rem'
          }}>
            Learn Smarter.<br />
            <span style={{
              background: 'linear-gradient(135deg, #4338ca 0%, #7c3aed 50%, #06b6d4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Improve Faster.
            </span>
          </h2>

          <p style={{
            fontSize: '1.15rem',
            color: '#475569',
            lineHeight: 1.65,
            marginBottom: '2.5rem',
            maxWidth: '560px'
          }}>
            An AI-powered personalized learning platform that understands your academic performance,
            automatically detects learning gaps, and delivers document-grounded AI tutoring.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/register" style={{
              textDecoration: 'none',
              padding: '14px 28px',
              backgroundColor: '#4338ca',
              color: '#ffffff',
              borderRadius: '10px',
              fontWeight: 700,
              fontSize: '1rem',
              boxShadow: '0 6px 20px rgba(67, 56, 202, 0.35)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              🚀 Create Account
            </Link>
            <Link to="/student/ai-assistant" style={{
              textDecoration: 'none',
              padding: '14px 26px',
              backgroundColor: '#ffffff',
              color: '#0f172a',
              borderRadius: '10px',
              fontWeight: 700,
              fontSize: '1rem',
              border: '1px solid #cbd5e1',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              💬 Explore AI Assistant
            </Link>
          </div>

          {/* Direct Portal Sign In at Start */}
          <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 750, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Institutional Portal Access:
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
              <Link to="/login?role=STUDENT" style={{
                textDecoration: 'none',
                padding: '12px 14px',
                backgroundColor: '#ecfdf5',
                color: '#065f46',
                border: '1px solid #a7f3d0',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                boxShadow: '0 2px 6px rgba(16, 185, 129, 0.1)',
                transition: 'all 0.15s ease'
              }}>
                <span style={{ fontSize: '1.35rem' }}>🎓</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>Student Login</div>
                  <div style={{ fontSize: '0.7rem', color: '#047857' }}>Courses & Telemetry</div>
                </div>
              </Link>

              <Link to="/login?role=TEACHER" style={{
                textDecoration: 'none',
                padding: '12px 14px',
                backgroundColor: '#eff6ff',
                color: '#1e40af',
                border: '1px solid #bfdbfe',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                boxShadow: '0 2px 6px rgba(59, 130, 246, 0.1)',
                transition: 'all 0.15s ease'
              }}>
                <span style={{ fontSize: '1.35rem' }}>👩‍🏫</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>Teacher Login</div>
                  <div style={{ fontSize: '0.7rem', color: '#1d4ed8' }}>Roll Call & Grading</div>
                </div>
              </Link>

              <Link to="/login?role=ADMIN" style={{
                textDecoration: 'none',
                padding: '12px 14px',
                backgroundColor: '#faf5ff',
                color: '#6b21a8',
                border: '1px solid #e9d5ff',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                boxShadow: '0 2px 6px rgba(168, 85, 247, 0.1)',
                transition: 'all 0.15s ease'
              }}>
                <span style={{ fontSize: '1.35rem' }}>🏛️</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>Admin Login</div>
                  <div style={{ fontSize: '0.7rem', color: '#7e22ce' }}>Curriculum & Health</div>
                </div>
              </Link>
            </div>
          </div>

          {/* Quick Metrics Badge */}
          <div style={{
            display: 'flex',
            gap: '2.5rem',
            marginTop: '3.5rem',
            paddingTop: '2rem',
            borderTop: '1px solid #e2e8f0'
          }}>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a' }}>100%</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>MySQL Persistence</div>
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#4338ca' }}>RAG AI</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>Grounded Citations</div>
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#059669' }}>SDG 4</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>Quality Education</div>
            </div>
          </div>
        </div>

        {/* Hero Interactive Visual Card */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          border: '1px solid #e2e8f0',
          padding: '2rem',
          boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.1)',
          position: 'relative'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginLeft: '0.5rem' }}>
                Adaptive Learning Telemetry
              </span>
            </div>
            <span style={{ fontSize: '0.75rem', padding: '3px 8px', backgroundColor: '#ecfdf5', color: '#059669', borderRadius: '6px', fontWeight: 700 }}>
              ● LIVE
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
              <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Cumulative CGPA</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginTop: '0.2rem' }}>9.20</div>
              <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 600 }}>↑ Top 5% Cohort</span>
            </div>
            <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
              <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Overall Attendance</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginTop: '0.2rem' }}>95.0%</div>
              <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 600 }}>✓ Compliant</span>
            </div>
          </div>

          {/* Simulated Gap Detection Card */}
          <div style={{
            padding: '1.25rem',
            backgroundColor: '#fffbeb',
            borderRadius: '12px',
            border: '1px solid #fef3c7',
            marginBottom: '1rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#b45309' }}>🎯 LEARNING GAP DETECTED</span>
              <span style={{ fontSize: '0.72rem', backgroundColor: '#fde68a', color: '#92400e', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>HIGH PRIORITY</span>
            </div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#78350f', margin: '0.4rem 0 0.2rem 0' }}>
              Database Management Systems: Normalization
            </h4>
            <p style={{ fontSize: '0.78rem', color: '#92400e', margin: 0 }}>
              Current assessment score is 58%. Recommended action: Review 2NF/3NF notes and complete AI Quiz.
            </p>
          </div>

          {/* RAG Snippet */}
          <div style={{
            padding: '1rem',
            backgroundColor: '#f1f5f9',
            borderRadius: '10px',
            fontSize: '0.82rem',
            color: '#334155'
          }}>
            <div style={{ fontWeight: 700, color: '#4338ca', marginBottom: '0.3rem' }}>
              💬 AI RAG Grounded Answer:
            </div>
            "BCNF requires that for every functional dependency X → Y, X must be a super key. Reduces anomalies to zero..."
          </div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section id="features" style={{ backgroundColor: '#ffffff', padding: '5rem 2rem', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <span style={{ color: '#4338ca', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            System Capabilities
          </span>
          <h3 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', margin: '0.6rem 0 3rem 0' }}>
            Everything You Need for Academic Excellence
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', textAlign: 'left' }}>
            <div style={{ padding: '2rem', borderRadius: '16px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🎯</div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>Personalized Learning</h4>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6 }}>
                Dynamic study roadmaps that adapt automatically based on your continuous assessment scores, homework, and weekly study hours.
              </p>
            </div>

            <div style={{ padding: '2rem', borderRadius: '16px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📈</div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>AI Performance Prediction</h4>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6 }}>
                Machine learning regression model trained on attendance, internal tests, and study logs to forecast your final GPA and identify risk.
              </p>
            </div>

            <div style={{ padding: '2rem', borderRadius: '16px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔍</div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>Learning Gap Detection</h4>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6 }}>
                Automated algorithmic scan detecting weak topics across subjects before final examinations take place.
              </p>
            </div>

            <div style={{ padding: '2rem', borderRadius: '16px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🤖</div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>RAG AI Learning Assistant</h4>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6 }}>
                Document-grounded AI conversational tutor that searches syllabus PDFs, provides verified chapter citations, and answers any academic question.
              </p>
            </div>

            <div style={{ padding: '2rem', borderRadius: '16px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📊</div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>Smart Analytics & Telemetry</h4>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6 }}>
                Pure SVG charts visualizing subject mastery, lecture attendance compliance, and historical examination performance.
              </p>
            </div>

            <div style={{ padding: '2rem', borderRadius: '16px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🛡️</div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>Verified Academic Records</h4>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6 }}>
                Cryptographic Keccak-256 certificate hashing ensuring student transcripts and credentials remain tamper-proof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How It Works Section */}
      <section id="how-it-works" style={{ padding: '5rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ color: '#4338ca', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Closed-Loop Methodology
          </span>
          <h3 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', margin: '0.6rem 0 0 0' }}>
            How the Platform Elevates Academic Performance
          </h3>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          backgroundColor: '#ffffff',
          padding: '2.5rem',
          borderRadius: '20px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
        }}>
          {[
            { step: '01', title: 'Student Data', desc: 'Assessments, Attendance, Activity' },
            { step: '02', title: 'AI Analysis', desc: 'ML Prediction & Risk Scoring' },
            { step: '03', title: 'Gap Detection', desc: 'Identifies Weak Concepts' },
            { step: '04', title: 'Recommendations', desc: 'Actionable Study Plans' },
            { step: '05', title: 'RAG Assistant', desc: '24/7 AI Grounded Tutor' },
            { step: '06', title: 'Higher CGPA', desc: 'Continuous Verified Mastery' }
          ].map((item, idx) => (
            <div key={idx} style={{ textAlign: 'center', flex: '1 1 160px', padding: '0.5rem' }}>
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: '#eef2ff',
                color: '#4338ca',
                fontWeight: 800,
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.75rem auto'
              }}>
                {item.step}
              </div>
              <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.25rem 0' }}>
                {item.title}
              </h5>
              <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SDG 4 Quality Education Section */}
      <section id="sdg4" style={{ backgroundColor: '#1e1b4b', color: '#ffffff', padding: '4.5rem 2rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{
            display: 'inline-block',
            padding: '6px 16px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '9999px',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '1rem',
            color: '#a5b4fc'
          }}>
            🌱 United Nations Sustainable Development Goal 4
          </div>
          <h3 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '1rem' }}>
            Empowering Quality Education Through Adaptive Technology
          </h3>
          <p style={{ fontSize: '1.05rem', color: '#cbd5e1', lineHeight: 1.7, maxWidth: '780px', margin: '0 auto 2.5rem auto' }}>
            Our platform directly addresses UN SDG Target 4.3 and 4.4 by democratizing personalized tutoring. By replacing
            one-size-fits-all education with intelligent early warning intervention and verifiable learning records,
            every student receives the exact support required to succeed.
          </p>
          <Link to="/register" style={{
            textDecoration: 'none',
            padding: '12px 28px',
            backgroundColor: '#059669',
            color: '#ffffff',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '0.95rem',
            boxShadow: '0 4px 14px rgba(5, 150, 105, 0.4)'
          }}>
            Join the Platform Today →
          </Link>
        </div>
      </section>

      {/* 6. Footer */}
      <footer style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '3rem 2rem 2rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        fontSize: '0.82rem',
        color: '#64748b'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <strong style={{ color: '#0f172a' }}>Adaptive Learning Platform</strong>
          <span>·</span>
          <span>Enterprise Academic Ecosystem</span>
        </div>
        <div>
          Technology Stack: React 18 · Spring Boot · MySQL 9.6 · Python FastAPI RAG
        </div>
      </footer>
    </div>
  )
}

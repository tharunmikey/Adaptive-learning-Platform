import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getRecommendationsFromAI } from '../services/api'

export default function StudentRecommendations({ user }) {
  const studentId = user?.id || 7
  const [recommendations, setRecommendations] = useState([
    {
      type: 'SUBJECT_REMEDIATION',
      title: 'Revise Database Management Systems Normalization',
      text: 'Your current assessment score in DBMS is 58%, which is below your overall 88.5% academic average. Revise 2NF, 3NF, and BCNF before attempting the upcoming internal test.',
      priority: 1,
      category: 'Academic Intervention',
      reason: 'Score below 70% benchmark in DBMS'
    },
    {
      type: 'ATTENDANCE_COMPLIANCE',
      title: 'Maintain Current 95% Attendance Momentum',
      text: 'Your attendance is exemplary and comfortably satisfies the university 75% minimum ordinance. Continue attending scheduled laboratory sessions.',
      priority: 2,
      category: 'Attendance Routine',
      reason: 'Compliance verification'
    },
    {
      type: 'HONORS_ENRICHMENT',
      title: 'Explore Advanced Distributed Systems & Consensus',
      text: 'Given your 9.20 CGPA and mastery of Operating Systems, you qualify for undergraduate research mentoring in distributed consensus algorithms.',
      priority: 3,
      category: 'Academic Enrichment',
      reason: 'Top 5% program ranking'
    }
  ])

  useEffect(() => {
    const fetchRecs = async () => {
      try {
        const res = await getRecommendationsFromAI({
          student_id: studentId,
          weak_subjects: ['Database Management Systems'],
          attendance_percentage: 95.0,
          cgpa: 9.2,
          student_name: user?.name || 'Aarav Kumar'
        })
        if (res?.data?.recommendations && res.data.recommendations.length > 0) {
          setRecommendations(res.data.recommendations)
        }
      } catch (e) {
        console.warn('Recs fetch fallback', e)
      }
    }
    fetchRecs()
  }, [studentId, user?.name])

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">💡 Personalized Pedagogical Recommendations</h2>
        <p className="page-subtitle">Adaptive interventions generated from marks, attendance, and predictive AI telemetry</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {recommendations.map((rec, i) => (
          <div
            key={i}
            className="card-panel"
            style={{
              margin: 0,
              borderLeft: rec.priority === 1 ? '5px solid #e11d48' : rec.priority === 2 ? '5px solid #059669' : '5px solid #0284c7'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontSize: '1.3rem' }}>
                  {rec.priority === 1 ? '🚨' : rec.priority === 2 ? '📅' : '🌟'}
                </span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  {rec.title}
                </h3>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <span className={`badge-tag ${rec.priority === 1 ? 'danger' : rec.priority === 2 ? 'success' : 'info'}`}>
                  Priority {rec.priority}
                </span>
                <span className="badge-tag info">
                  {rec.category || 'Academic'}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-body)', lineHeight: '1.6', marginBottom: '1rem' }}>
              {rec.text}
            </p>

            {rec.reason && (
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                <strong>Trigger:</strong> {rec.reason}
              </div>
            )}

            <div>
              <Link
                to="/student/ai-assistant"
                className="btn btn-primary btn-sm"
              >
                🤖 Ask RAG AI Assistant about this topic →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

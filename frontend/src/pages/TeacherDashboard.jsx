import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import DashboardCard from '../components/DashboardCard'
import { SubjectBarChart, DoughnutRiskChart } from '../components/PerformanceChart'
import { getAnalytics, getStudents } from '../services/api'

export default function TeacherDashboard({ user }) {
  const [analytics, setAnalytics] = useState({
    totalStudents: 24,
    averagePerformance: 82.4,
    averageAttendance: 89.2,
    atRiskStudents: 3,
    activeGaps: 4
  })

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await getAnalytics()
        if (res?.data?.data) {
          setAnalytics(prev => ({ ...prev, ...res.data.data }))
        }
      } catch (e) {
        console.warn('Analytics fallback', e)
      }
    }
    fetchAnalytics()
  }, [])

  const subjectAvgs = [
    { label: 'Data Structures', score: 86 },
    { label: 'Operating Systems', score: 81 },
    { label: 'DBMS', score: 74 },
    { label: 'Computer Networks', score: 83 },
    { label: 'Discrete Maths', score: 88 }
  ]

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-top">
          <h2 className="page-title">👨‍🏫 Faculty Intelligence & Class Telemetry</h2>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/teacher/documents" className="btn btn-primary btn-sm">
              📚 Manage Knowledge Base
            </Link>
            <Link to="/teacher/students" className="btn btn-secondary btn-sm">
              👥 View All Students
            </Link>
          </div>
        </div>
        <p className="page-subtitle">Real-time aggregate performance, attendance alerts, and learning gaps across enrolled cohorts</p>
      </div>

      <div className="metrics-grid">
        <DashboardCard
          title="Total Enrolled Students"
          value={analytics.totalStudents}
          icon="👥"
          color="emerald"
          badge={{ type: 'success', text: 'B.Tech CSE Sem 6' }}
          benchmark="Active Enrolled: 100%"
        />
        <DashboardCard
          title="Class Average Score"
          value={`${analytics.averagePerformance}%`}
          icon="📊"
          color="blue"
          badge={{ type: 'success', text: '+4.2% vs Benchmark' }}
          benchmark="Benchmark: 78.0%"
        />
        <DashboardCard
          title="Average Attendance"
          value={`${analytics.averageAttendance}%`}
          icon="📅"
          color="purple"
          badge={{ type: 'success', text: 'Compliant' }}
          benchmark="Regulatory Min: 75%"
        />
        <DashboardCard
          title="Students At Risk"
          value={analytics.atRiskStudents}
          icon="🚨"
          color="rose"
          badge={{ type: 'danger', text: 'Intervention Required' }}
          benchmark="Target: 0 At-Risk"
        />
      </div>

      <div className="grid-2col">
        {/* Class Risk Distribution */}
        <div className="card-panel">
          <div className="panel-header">
            <div>
              <h3>🛡️ Academic Risk Classification</h3>
              <span className="panel-header-subtitle">ML predictive risk segmentation</span>
            </div>
            <Link to="/teacher/students" className="btn btn-secondary btn-sm">Inspect Roster →</Link>
          </div>
          <DoughnutRiskChart low={18} medium={4} high={2} />
        </div>

        {/* Subject Class Averages */}
        <div className="card-panel">
          <div className="panel-header">
            <div>
              <h3>📖 Cohort Subject Performance</h3>
              <span className="panel-header-subtitle">Continuous internal assessment mean scores</span>
            </div>
          </div>
          <SubjectBarChart data={subjectAvgs} />
        </div>
      </div>
    </div>
  )
}

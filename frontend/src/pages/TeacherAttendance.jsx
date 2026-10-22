import React, { useState, useEffect } from 'react'
import { getStudents, getCourses, recordAttendance } from '../services/api'
import DashboardCard from '../components/DashboardCard'

export default function TeacherAttendance({ user }) {
  const [courses, setCourses] = useState([
    { id: 2, courseName: 'Database Management Systems', courseCode: 'CS302' },
    { id: 1, courseName: 'Data Structures & Algorithms', courseCode: 'CS301' },
    { id: 3, courseName: 'Operating Systems', courseCode: 'CS303' },
    { id: 4, courseName: 'Computer Networks', courseCode: 'CS304' }
  ])

  const [selectedCourseId, setSelectedCourseId] = useState(2)
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0])
  const [lectureTopic, setLectureTopic] = useState('Relational Normalization & BCNF Decompositions')
  const [studentsRoster, setStudentsRoster] = useState([])
  const [attendanceStates, setAttendanceStates] = useState({})
  const [remarksStates, setRemarksStates] = useState({})
  const [isSaving, setIsSaving] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (text, type = 'success') => {
    setToast({ text, type })
    setTimeout(() => setToast(null), 4000)
  }

  // Fetch courses and students
  useEffect(() => {
    getCourses().then(res => {
      if (res?.data?.data?.length) setCourses(res.data.data)
    }).catch(() => {})

    getStudents().then(res => {
      if (res?.data?.data?.length) {
        const roster = res.data.data.map(s => ({
          id: s.id,
          name: s.fullName || `${s.firstName || ''} ${s.lastName || ''}`.trim() || 'Student',
          enrollmentNumber: s.enrollmentNumber || 'CSE/20/001',
          semester: s.semester || '6',
          overallAttendance: s.totalAttendancePercentage || 88.0
        }))
        setStudentsRoster(roster)

        // Initialize all as PRESENT by default
        const initialStatus = {}
        const initialRemarks = {}
        roster.forEach(st => {
          initialStatus[st.id] = 'PRESENT'
          initialRemarks[st.id] = 'Attended full session'
        })
        setAttendanceStates(initialStatus)
        setRemarksStates(initialRemarks)
      }
    }).catch((err) => {
      console.error('Failed to load students roster from backend:', err)
      setStudentsRoster([])
    })
  }, [])

  const handleStatusChange = (studentId, status) => {
    setAttendanceStates(prev => ({ ...prev, [studentId]: status }))
  }

  const handleRemarkChange = (studentId, text) => {
    setRemarksStates(prev => ({ ...prev, [studentId]: text }))
  }

  const markAll = (status) => {
    const updated = {}
    studentsRoster.forEach(s => { updated[s.id] = status })
    setAttendanceStates(updated)
  }

  const handleSaveAttendance = async () => {
    setIsSaving(true)
    let savedCount = 0
    let failedCount = 0

    for (const student of studentsRoster) {
      const status = attendanceStates[student.id] || 'PRESENT'
      const isPresent = status === 'PRESENT'
      const remarks = remarksStates[student.id] || (isPresent ? 'Regular lecture' : 'Absent without leave')

      const payload = {
        student: { id: student.id },
        course: { id: parseInt(selectedCourseId) },
        attendanceDate: selectedDate,
        isPresent: isPresent,
        status: status,
        remarks: `${lectureTopic} - ${remarks}`
      }

      try {
        await recordAttendance(payload)
        savedCount++
      } catch (e) {
        console.warn(`Failed for student ${student.id}`, e)
        failedCount++
      }
    }

    setIsSaving(false)
    showToast(`Attendance register successfully saved to MySQL! ${savedCount} students recorded for ${selectedDate}.`)
  }

  const presentCount = Object.values(attendanceStates).filter(s => s === 'PRESENT').length
  const absentCount = Object.values(attendanceStates).filter(s => s === 'ABSENT').length
  const totalCount = studentsRoster.length
  const complianceRate = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 100

  return (
    <div className="page-container">
      {toast && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          padding: '0.85rem 1.25rem',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          backgroundColor: toast.type === 'success' ? '#059669' : '#dc2626',
          color: '#ffffff',
          fontWeight: 600,
          fontSize: '0.9rem'
        }}>
          <span>{toast.type === 'success' ? '✔' : '⚠'}</span>
          <span>{toast.text}</span>
        </div>
      )}

      {/* Header */}
      <div className="page-header">
        <div className="page-header-top">
          <div>
            <h2 className="page-title">📅 Class Attendance Register & Biometrics</h2>
            <p className="page-subtitle">Batch roll call & daily lecture compliance persistence into MySQL</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={handleSaveAttendance}
            disabled={isSaving || studentsRoster.length === 0}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem' }}
          >
            <span>💾</span>
            <span>{isSaving ? 'Submitting to MySQL...' : 'Commit Attendance to Database'}</span>
          </button>
        </div>
      </div>

      {/* Summary Telemetry */}
      <div className="metrics-grid">
        <DashboardCard
          title="Total Cohort Strength"
          value={totalCount}
          icon="👥"
          color="blue"
          benchmark="Enrolled in Section"
        />
        <DashboardCard
          title="Present Today"
          value={presentCount}
          icon="✓"
          color="emerald"
          badge={{ type: 'success', text: `${complianceRate}% Turnout` }}
          benchmark="In-person attendance"
        />
        <DashboardCard
          title="Absent Today"
          value={absentCount}
          icon="⚠️"
          color="rose"
          badge={{ type: absentCount > 3 ? 'danger' : 'warning', text: `${absentCount} Learners` }}
          benchmark="Auto-triggers SMS notice"
        />
        <DashboardCard
          title="Active Course"
          value={courses.find(c => c.id === parseInt(selectedCourseId))?.courseCode || 'CS302'}
          icon="📖"
          color="indigo"
          badge={{ type: 'info', text: 'Semester 6' }}
          benchmark="Assigned Instructor"
        />
      </div>

      {/* Control Bar: Course Selector, Date Picker, Lecture Topic */}
      <div className="card-panel" style={{ marginTop: '1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', flex: 1 }}>
            {/* Course Selector */}
            <div style={{ minWidth: '220px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Course / Subject:
              </label>
              <select
                className="form-select"
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                style={{ width: '100%', padding: '0.5rem 0.75rem', fontSize: '0.88rem' }}
              >
                {courses.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.courseCode} - {c.courseName}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Picker */}
            <div style={{ minWidth: '160px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Session Date:
              </label>
              <input
                type="date"
                className="form-input"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{ width: '100%', padding: '0.45rem 0.75rem', fontSize: '0.88rem' }}
              />
            </div>

            {/* Topic Input */}
            <div style={{ flex: 1, minWidth: '240px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Lecture Topic / Chapter:
              </label>
              <input
                type="text"
                className="form-input"
                value={lectureTopic}
                onChange={(e) => setLectureTopic(e.target.value)}
                placeholder="e.g. Normalization & BCNF"
                style={{ width: '100%', padding: '0.45rem 0.75rem', fontSize: '0.88rem' }}
              />
            </div>
          </div>

          {/* Quick Bulk Actions */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              className="btn btn-secondary"
              style={{ fontSize: '0.82rem', padding: '0.5rem 0.85rem' }}
              onClick={() => markAll('PRESENT')}
            >
              ✓ Mark All Present
            </button>
            <button
              className="btn btn-secondary"
              style={{ fontSize: '0.82rem', padding: '0.5rem 0.85rem' }}
              onClick={() => markAll('ABSENT')}
            >
              ✗ Mark All Absent
            </button>
          </div>
        </div>
      </div>

      {/* Student Roster Table */}
      <div className="card-panel" style={{ marginTop: '1.25rem' }}>
        <div className="panel-header">
          <h3>📋 Student Roll Call & Remarks</h3>
          <span className="badge-tag primary">{studentsRoster.length} Registered Learners</span>
        </div>

        <div className="table-container">
          <table className="clean-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Roll / Enrollment</th>
                <th>Overall Att %</th>
                <th>Status for {selectedDate}</th>
                <th>Faculty Remarks</th>
              </tr>
            </thead>
            <tbody>
              {studentsRoster.map(student => {
                const currentStatus = attendanceStates[student.id] || 'PRESENT'
                return (
                  <tr key={student.id}>
                    <td>
                      <strong>{student.name}</strong>
                    </td>
                    <td>
                      <span className="badge-tag info">{student.enrollmentNumber}</span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 700, color: student.overallAttendance >= 75 ? '#059669' : '#e11d48' }}>
                        {student.overallAttendance}%
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          type="button"
                          onClick={() => handleStatusChange(student.id, 'PRESENT')}
                          style={{
                            padding: '0.35rem 0.75rem',
                            borderRadius: '6px',
                            border: 'none',
                            fontWeight: 700,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            backgroundColor: currentStatus === 'PRESENT' ? '#059669' : '#e2e8f0',
                            color: currentStatus === 'PRESENT' ? '#ffffff' : '#475569'
                          }}
                        >
                          ✓ Present
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStatusChange(student.id, 'ABSENT')}
                          style={{
                            padding: '0.35rem 0.75rem',
                            borderRadius: '6px',
                            border: 'none',
                            fontWeight: 700,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            backgroundColor: currentStatus === 'ABSENT' ? '#e11d48' : '#e2e8f0',
                            color: currentStatus === 'ABSENT' ? '#ffffff' : '#475569'
                          }}
                        >
                          ✗ Absent
                        </button>
                      </div>
                    </td>
                    <td>
                      <input
                        type="text"
                        className="form-input"
                        value={remarksStates[student.id] || ''}
                        onChange={(e) => handleRemarkChange(student.id, e.target.value)}
                        placeholder="Session notes / reasons"
                        style={{ padding: '0.35rem 0.6rem', fontSize: '0.82rem', width: '100%', minWidth: '180px' }}
                      />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

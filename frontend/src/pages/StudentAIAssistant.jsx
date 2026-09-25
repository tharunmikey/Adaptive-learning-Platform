import React from 'react'
import AIChat from '../components/AIChat'

export default function StudentAIAssistant({ user }) {
  const studentId = user?.id || 7
  const studentName = user?.name || user?.email?.split('@')[0] || 'Aarav Kumar'
  const weakSubjects = ['Database Management Systems']

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">🤖 Document-Grounded RAG AI Learning Assistant</h2>
        <p className="page-subtitle">
          Retrieves syllabus documents, provides exact section citations, and records queries to MySQL in real-time
        </p>
      </div>

      <AIChat
        studentId={studentId}
        studentName={studentName}
        weakSubjects={weakSubjects}
      />
    </div>
  )
}

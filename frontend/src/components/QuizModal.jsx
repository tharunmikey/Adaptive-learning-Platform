import React, { useState } from 'react'
import { saveQuizResult } from '../services/api'

export default function QuizModal({ quizData, studentId = 1, onClose, onSaved }) {
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [savedSuccess, setSavedSuccess] = useState(false)

  const questions = quizData?.questions || []
  const topic = quizData?.topic || 'General Practice'

  const handleSelect = (qIdx, optChar) => {
    if (submitted) return
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: optChar }))
  }

  const handleSubmit = () => {
    setSubmitted(true)
  }

  // Calculate score
  let correctCount = 0
  questions.forEach((q, idx) => {
    const chosen = selectedAnswers[idx]
    if (chosen && q.correct_option && chosen.toUpperCase() === q.correct_option.toUpperCase()) {
      correctCount++
    }
  })
  const scorePercent = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0

  const handleSaveToDatabase = async () => {
    setIsSaving(true)
    try {
      await saveQuizResult({
        student_id: studentId,
        topic,
        total_questions: questions.length,
        correct_answers: correctCount,
        score_percentage: scorePercent,
        details: {
          submitted_at: new Date().toISOString(),
          answers: selectedAnswers,
          score_percentage: scorePercent
        }
      })
      setSavedSuccess(true)
      if (onSaved) onSaved()
    } catch (e) {
      console.error('Failed to save quiz', e)
      alert('Error saving quiz result to database.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: '680px' }}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              📝 AI Practice Quiz: {topic}
            </h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {questions.length} Questions · Automatic Evaluation & MySQL Recording
            </span>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            ✕
          </button>
        </div>

        <div className="modal-body" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {questions.map((q, qIdx) => {
            const chosen = selectedAnswers[qIdx]
            const isCorrect = chosen && q.correct_option && chosen.toUpperCase() === q.correct_option.toUpperCase()

            return (
              <div
                key={qIdx}
                style={{
                  marginBottom: '1.5rem',
                  padding: '1.1rem',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-main)', marginBottom: '0.8rem' }}>
                  {qIdx + 1}. {q.question}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {q.options?.map((opt, oIdx) => {
                    const optChar = opt.charAt(0).toUpperCase()
                    const isSelected = chosen === optChar
                    let borderStyle = '1px solid #cbd5e1'
                    let bgStyle = '#ffffff'

                    if (submitted) {
                      if (optChar === q.correct_option) {
                        borderStyle = '1px solid #059669'
                        bgStyle = '#ecfdf5'
                      } else if (isSelected && !isCorrect) {
                        borderStyle = '1px solid #e11d48'
                        bgStyle = '#fee2e2'
                      }
                    } else if (isSelected) {
                      borderStyle = '2px solid #059669'
                      bgStyle = '#f0fdf4'
                    }

                    return (
                      <div
                        key={oIdx}
                        onClick={() => handleSelect(qIdx, optChar)}
                        style={{
                          padding: '0.65rem 0.9rem',
                          borderRadius: 'var(--radius-sm)',
                          border: borderStyle,
                          backgroundColor: bgStyle,
                          cursor: submitted ? 'default' : 'pointer',
                          fontSize: '0.86rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}
                      >
                        <span style={{ fontWeight: 700, width: '20px' }}>{optChar})</span>
                        <span>{opt.substring(2).trim()}</span>
                      </div>
                    )
                  })}
                </div>

                {submitted && (
                  <div style={{ marginTop: '0.85rem', padding: '0.75rem', backgroundColor: '#ffffff', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', borderLeft: isCorrect ? '4px solid #059669' : '4px solid #e11d48' }}>
                    <div style={{ fontWeight: 700, color: isCorrect ? '#059669' : '#e11d48', marginBottom: '0.2rem' }}>
                      {isCorrect ? '✓ Correct Answer' : `✗ Incorrect (Correct: Option ${q.correct_option})`}
                    </div>
                    <p style={{ color: 'var(--text-body)' }}>{q.explanation}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="modal-footer" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            {submitted && (
              <span style={{ fontSize: '1rem', fontWeight: 800, color: scorePercent >= 70 ? '#059669' : '#d97706' }}>
                Score: {correctCount}/{questions.length} ({scorePercent}%)
              </span>
            )}
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {!submitted ? (
              <button
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={Object.keys(selectedAnswers).length === 0}
              >
                Submit Answers
              </button>
            ) : savedSuccess ? (
              <span className="badge-tag success" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                ✓ Result Saved to MySQL
              </span>
            ) : (
              <button
                className="btn btn-primary"
                onClick={handleSaveToDatabase}
                disabled={isSaving}
              >
                {isSaving ? 'Saving to Database...' : '💾 Save Result to MySQL'}
              </button>
            )}
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

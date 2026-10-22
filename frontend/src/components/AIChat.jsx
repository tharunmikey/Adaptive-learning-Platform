import React, { useState, useRef, useEffect } from 'react'
import { askRAG, generateQuiz, summarizeTopic, explainSimply, giveExample } from '../services/api'
import QuizModal from './QuizModal'

function FormattedText({ content }) {
  if (!content) return null
  const parts = content.split(/(```[\s\S]*?```)/g)

  return (
    <div className="formatted-chat-text" style={{ lineHeight: '1.65', fontSize: '0.92rem' }}>
      {parts.map((part, pIdx) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const lines = part.slice(3, -3).trim().split('\n')
          const lang = lines[0].match(/^[a-zA-Z0-9_-]+$/) ? lines[0] : ''
          const code = lang ? lines.slice(1).join('\n') : lines.join('\n')

          return (
            <div key={pIdx} style={{
              backgroundColor: '#0f172a',
              color: '#f8fafc',
              borderRadius: '8px',
              margin: '0.8rem 0',
              overflow: 'hidden',
              border: '1px solid #334155'
            }}>
              {lang && (
                <div style={{
                  padding: '4px 12px',
                  backgroundColor: '#1e293b',
                  color: '#94a3b8',
                  fontSize: '0.72rem',
                  fontFamily: 'monospace',
                  textTransform: 'uppercase',
                  borderBottom: '1px solid #334155'
                }}>
                  {lang}
                </div>
              )}
              <pre style={{
                margin: 0,
                padding: '12px 16px',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                fontSize: '0.82rem',
                overflowX: 'auto',
                lineHeight: '1.5'
              }}>
                <code>{code}</code>
              </pre>
            </div>
          )
        }

        const lines = part.split('\n')
        return (
          <div key={pIdx}>
            {lines.map((line, lIdx) => {
              const trimmed = line.trim()
              if (!trimmed) return <div key={lIdx} style={{ height: '0.4rem' }} />

              if (trimmed.startsWith('### ')) {
                return (
                  <h4 key={lIdx} style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: '#0f172a',
                    marginTop: lIdx > 0 ? '0.8rem' : '0.2rem',
                    marginBottom: '0.35rem'
                  }}>
                    {trimmed.replace(/^###\s+/, '')}
                  </h4>
                )
              }
              if (trimmed.startsWith('## ')) {
                return (
                  <h3 key={lIdx} style={{
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    marginTop: lIdx > 0 ? '0.9rem' : '0.2rem',
                    marginBottom: '0.35rem'
                  }}>
                    {trimmed.replace(/^##\s+/, '')}
                  </h3>
                )
              }

              const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('• ')
              const isNumbered = /^\d+\.\s+/.test(trimmed)

              const renderSpans = (str) => {
                const tokens = str.split(/(\*\*.*?\*\*|`.*?`)/g)
                return tokens.map((token, tIdx) => {
                  if (token.startsWith('**') && token.endsWith('**')) {
                    return <strong key={tIdx} style={{ color: '#0f172a', fontWeight: 650 }}>{token.slice(2, -2)}</strong>
                  }
                  if (token.startsWith('`') && token.endsWith('`')) {
                    return (
                      <code key={tIdx} style={{
                        backgroundColor: 'rgba(5, 150, 105, 0.08)',
                        color: '#047857',
                        padding: '2px 5px',
                        borderRadius: '4px',
                        fontSize: '0.85em',
                        fontFamily: 'monospace'
                      }}>
                        {token.slice(1, -1)}
                      </code>
                    )
                  }
                  return token
                })
              }

              if (isBullet) {
                return (
                  <div key={lIdx} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem', paddingLeft: '0.4rem' }}>
                    <span style={{ color: '#059669', fontWeight: 700 }}>•</span>
                    <div>{renderSpans(trimmed.replace(/^[-•]\s+/, ''))}</div>
                  </div>
                )
              }

              if (isNumbered) {
                const match = trimmed.match(/^(\d+\.)\s+(.*)/)
                if (match) {
                  return (
                    <div key={lIdx} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem', paddingLeft: '0.4rem' }}>
                      <span style={{ color: '#059669', fontWeight: 600, minWidth: '1.2rem' }}>{match[1]}</span>
                      <div>{renderSpans(match[2])}</div>
                    </div>
                  )
                }
              }

              return (
                <p key={lIdx} style={{ marginBottom: '0.35rem', color: '#1e293b' }}>
                  {renderSpans(trimmed)}
                </p>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}

export default function AIChat({ studentId = 1, studentName = 'Student', weakSubjects = [] }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'ai',
      text: `Hello ${studentName}! I am your document-grounded AI Learning Assistant. You can ask me any question from your curriculum (DBMS, Operating Systems, Data Structures, Networks) or general educational concepts. How can I assist you today?`,
      sources: [],
      retrievalUsed: true,
      topic: 'Introduction'
    }
  ])
  const [inputQuestion, setInputQuestion] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [currentTopic, setCurrentTopic] = useState('Database Management Systems')
  const [quizModalData, setQuizModalData] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async (questionText = inputQuestion) => {
    const q = (questionText || '').trim()
    if (!q || isLoading) return

    const userMsg = { id: Date.now(), role: 'user', text: q }
    setMessages(prev => [...prev, userMsg])
    setInputQuestion('')
    setIsLoading(true)

    // Format conversation history for context resolution
    const historyPayload = messages.slice(-4).map(m => ({
      role: m.role,
      content: m.text
    }))

    try {
      const res = await askRAG({
        question: q,
        student_id: studentId,
        student_name: studentName,
        weak_subjects: weakSubjects,
        conversation_history: historyPayload
      })

      const aiMsg = {
        id: Date.now() + 1,
        role: 'ai',
        text: res.data.answer || 'No response generated.',
        sources: res.data.sources || [],
        retrievalUsed: res.data.retrievalUsed,
        topic: res.data.topic || q,
        followUps: res.data.follow_up_questions || []
      }

      setCurrentTopic(res.data.topic || q)
      setMessages(prev => [...prev, aiMsg])
    } catch (err) {
      console.error('RAG Query Failed', err)
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'ai',
          text: 'I encountered an issue connecting to the AI Intelligence service. Please verify that the RAG service is running on port 8000.',
          sources: []
        }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  // Action Button 1: Generate Quiz
  const handleActionQuiz = async (topic = currentTopic) => {
    setIsLoading(true)
    try {
      const res = await generateQuiz({ topic, question_count: 5 })
      setQuizModalData(res.data)
    } catch (err) {
      console.error('Quiz Generation Error', err)
      alert('Failed to generate quiz. Please retry.')
    } finally {
      setIsLoading(false)
    }
  }

  // Action Button 2: Summarize
  const handleActionSummary = async (topic = currentTopic) => {
    setIsLoading(true)
    try {
      const res = await summarizeTopic({ topic })
      const aiMsg = {
        id: Date.now(),
        role: 'ai',
        text: res.data.summary || 'Summary unavailable.',
        sources: [{ document: 'Syllabus Synthesizer', page: 'Summary Module' }],
        topic,
        retrievalUsed: true
      }
      setMessages(prev => [...prev, aiMsg])
    } catch (err) {
      console.error('Summary Error', err)
    } finally {
      setIsLoading(false)
    }
  }

  // Action Button 3: Explain Simply
  const handleActionExplain = async (topic = currentTopic) => {
    setIsLoading(true)
    try {
      const res = await explainSimply({ topic })
      const aiMsg = {
        id: Date.now(),
        role: 'ai',
        text: res.data.explanation || 'Explanation unavailable.',
        sources: [{ document: 'Beginner Intuition Guide', page: 'Analogies' }],
        topic,
        retrievalUsed: true
      }
      setMessages(prev => [...prev, aiMsg])
    } catch (err) {
      console.error('Explain Error', err)
    } finally {
      setIsLoading(false)
    }
  }

  // Action Button 4: Give Example
  const handleActionExample = async (topic = currentTopic) => {
    setIsLoading(true)
    try {
      const res = await giveExample({ topic })
      const aiMsg = {
        id: Date.now(),
        role: 'ai',
        text: res.data.example || 'Example unavailable.',
        sources: [{ document: 'Code and System Design Repository', page: 'Applied' }],
        topic,
        retrievalUsed: true
      }
      setMessages(prev => [...prev, aiMsg])
    } catch (err) {
      console.error('Example Error', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleClear = () => {
    setMessages([
      {
        id: 1,
        role: 'ai',
        text: 'Chat history cleared. How can I assist you with your studies?',
        sources: [],
        retrievalUsed: true
      }
    ])
  }

  return (
    <div className="chat-window">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="nav-brand-logo" style={{ width: '32px', height: '32px', fontSize: '0.9rem' }}>AI</div>
          <div>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)' }}>
              RAG AI Learning Assistant
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Document-Grounded Retrieval · Vector Semantic Search · Transparent Citations
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={handleClear} title="Clear conversation">
            🗑️ Clear
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.map((m) => (
          <div key={m.id} className={`chat-message ${m.role}`}>
            <div className="chat-bubble">
              <FormattedText content={m.text} />

              {/* RAG Sources Citations */}
              {m.role === 'ai' && m.sources && m.sources.length > 0 && (
                <div className="chat-sources-box">
                  <div style={{ fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span>{m.retrievalUsed ? '📄 Grounded Sources:' : '🌐 Source Citation:'}</span>
                    {!m.retrievalUsed && (
                      <span className="badge-tag info">General Educational Knowledge</span>
                    )}
                  </div>
                  <div>
                    {m.sources.map((src, sIdx) => (
                      <span key={sIdx} className="source-item-badge">
                        📄 {src.document} {src.page && src.page !== 'N/A' ? `· Page ${src.page}` : ''} {src.section ? `(${src.section})` : ''}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons Bar for AI messages */}
              {m.role === 'ai' && m.id !== 1 && (
                <div className="chat-action-bar">
                  <button className="action-pill-btn" onClick={() => handleActionQuiz(m.topic)}>
                    📝 Generate 5 MCQs
                  </button>
                  <button className="action-pill-btn" onClick={() => handleActionSummary(m.topic)}>
                    📋 Summarize
                  </button>
                  <button className="action-pill-btn" onClick={() => handleActionExplain(m.topic)}>
                    👶 Explain Simply
                  </button>
                  <button className="action-pill-btn" onClick={() => handleActionExample(m.topic)}>
                    💻 Give Example
                  </button>
                  <button
                    className="action-pill-btn"
                    style={{ background: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1' }}
                    onClick={() => handleCopy(m.id, m.text)}
                  >
                    {copiedId === m.id ? '✓ Copied' : '📋 Copy'}
                  </button>
                </div>
              )}

              {/* Follow-up suggestions */}
              {m.followUps && m.followUps.length > 0 && (
                <div style={{ marginTop: '0.8rem', paddingTop: '0.6rem', borderTop: '1px dashed #e2e8f0' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Suggested Next Questions:</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.3rem' }}>
                    {m.followUps.map((fu, fIdx) => (
                      <button
                        key={fIdx}
                        onClick={() => handleSend(fu)}
                        style={{
                          background: 'none',
                          border: '1px solid #e2e8f0',
                          borderRadius: 'var(--radius-full)',
                          padding: '3px 10px',
                          fontSize: '0.75rem',
                          color: 'var(--primary-emerald)',
                          cursor: 'pointer'
                        }}
                      >
                        • {fu}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="chat-message ai">
            <div className="chat-bubble" style={{ color: 'var(--text-muted)' }}>
              ⚡ Consulting syllabus knowledge base and formulating answer...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Starters */}
      <div style={{ padding: '0.5rem 1.25rem', backgroundColor: '#f8fafc', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '0.5rem', overflowX: 'auto', fontSize: '0.78rem' }}>
        <span style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Try asking:</span>
        <button
          onClick={() => handleSend('What is normalization in DBMS and why is it needed?')}
          style={{ background: 'none', border: 'none', color: 'var(--primary-emerald)', cursor: 'pointer', whiteSpace: 'nowrap', textDecoration: 'underline' }}
        >
          Normalization in DBMS
        </button>
        <span style={{ color: '#cbd5e1' }}>|</span>
        <button
          onClick={() => handleSend('Explain 2NF with a simple example.')}
          style={{ background: 'none', border: 'none', color: 'var(--primary-emerald)', cursor: 'pointer', whiteSpace: 'nowrap', textDecoration: 'underline' }}
        >
          Explain 2NF
        </button>
        <span style={{ color: '#cbd5e1' }}>|</span>
        <button
          onClick={() => handleSend('How does TCP ensure reliable transfer compared to UDP?')}
          style={{ background: 'none', border: 'none', color: 'var(--primary-emerald)', cursor: 'pointer', whiteSpace: 'nowrap', textDecoration: 'underline' }}
        >
          TCP vs UDP
        </button>
        <span style={{ color: '#cbd5e1' }}>|</span>
        <button
          onClick={() => handleSend('What is photosynthesis?')}
          style={{ background: 'none', border: 'none', color: 'var(--primary-emerald)', cursor: 'pointer', whiteSpace: 'nowrap', textDecoration: 'underline' }}
        >
          What is Photosynthesis? (General)
        </button>
      </div>

      {/* Input */}
      <form
        className="chat-input-area"
        onSubmit={(e) => {
          e.preventDefault()
          handleSend()
        }}
      >
        <input
          type="text"
          className="form-input"
          placeholder="Ask anything about your syllabus or studies (e.g., 'What is 3NF?', 'Explain binary search')..."
          value={inputQuestion}
          onChange={(e) => setInputQuestion(e.target.value)}
          disabled={isLoading}
        />
        <button type="submit" className="btn btn-primary" disabled={isLoading || !inputQuestion.trim()}>
          {isLoading ? 'Thinking...' : 'Ask AI'}
        </button>
      </form>

      {/* Interactive Quiz Modal */}
      {quizModalData && (
        <QuizModal
          quizData={quizModalData}
          studentId={studentId}
          onClose={() => setQuizModalData(null)}
          onSaved={() => {
            setMessages(prev => [
              ...prev,
              {
                id: Date.now(),
                role: 'ai',
                text: `✅ Quiz results for **${quizModalData.topic}** have been successfully saved to MySQL (\`quiz_results\` table). You can verify your record in MySQL Workbench or your assessments tab!`,
                sources: []
              }
            ])
          }}
        />
      )}
    </div>
  )
}

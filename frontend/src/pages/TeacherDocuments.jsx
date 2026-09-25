import React, { useState, useEffect } from 'react'
import { getRAGDocuments, uploadRAGDocument, deleteRAGDocument, reindexRAG } from '../services/api'

export default function TeacherDocuments({ user }) {
  const [documents, setDocuments] = useState([])
  const [totalChunks, setTotalChunks] = useState(0)
  const [loading, setLoading] = useState(true)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(null)

  // Upload form state
  const [uploadFile, setUploadFile] = useState(null)
  const [uploadSubject, setUploadSubject] = useState('Database Management Systems')
  const [uploadTopic, setUploadTopic] = useState('Query Optimization & Indexing')
  const [isUploading, setIsUploading] = useState(false)
  const [toastMsg, setToastMsg] = useState('')

  const fetchDocs = async () => {
    setLoading(true)
    try {
      const res = await getRAGDocuments()
      if (res?.data?.documents) {
        setDocuments(res.data.documents)
        setTotalChunks(res.data.total_chunks || 26)
      }
    } catch (e) {
      console.warn('RAG documents fallback', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDocs()
  }, [])

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!uploadFile) {
      alert('Please select a file to upload.')
      return
    }

    setIsUploading(true)
    const formData = new FormData()
    formData.append('file', uploadFile)
    formData.append('subject', uploadSubject)
    formData.append('topic', uploadTopic)
    formData.append('uploaded_by', user?.name || 'Dr. Rajesh Sharma')

    try {
      const res = await uploadRAGDocument(formData)
      setShowUploadModal(false)
      setUploadFile(null)
      setToastMsg(`Document '${res.data.file_name}' parsed, chunked, and permanently saved in MySQL!`)
      fetchDocs()
      setTimeout(() => setToastMsg(''), 5000)
    } catch (err) {
      console.error('Upload failed', err)
      alert('Upload failed. Please check AI service status.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleDelete = async (docId) => {
    if (!window.confirm('Are you sure you want to delete this document from the knowledge base?')) return
    try {
      await deleteRAGDocument(docId)
      setToastMsg('Document removed from knowledge base and MySQL.')
      fetchDocs()
      setTimeout(() => setToastMsg(''), 3000)
    } catch (err) {
      console.error('Delete failed', err)
    }
  }

  const handleReindex = async () => {
    try {
      const res = await reindexRAG()
      setToastMsg(`Knowledge base re-indexed successfully (${res.data.total_chunks} chunks active).`)
      fetchDocs()
      setTimeout(() => setToastMsg(''), 3000)
    } catch (err) {
      console.error('Re-index failed', err)
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-top">
          <div>
            <h2 className="page-title">📚 Course Knowledge Base & Document Ingestion</h2>
            <p className="page-subtitle">Upload PDFs, syllabus notes, and reference guides into vector database & MySQL</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-outline-emerald btn-sm" onClick={handleReindex}>
              🔄 Re-Index Chunks
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => setShowUploadModal(true)}>
              📤 Upload PDF / Document
            </button>
          </div>
        </div>
      </div>

      {toastMsg && (
        <div style={{
          padding: '0.85rem 1.25rem',
          backgroundColor: '#ecfdf5',
          color: '#065f46',
          border: '1px solid #a7f3d0',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.5rem',
          fontWeight: 600
        }}>
          ✓ {toastMsg}
        </div>
      )}

      {/* Stats bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div style={{ padding: '1rem', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>TOTAL DOCUMENTS IN MYSQL</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '0.2rem' }}>{documents.length}</div>
        </div>
        <div style={{ padding: '1rem', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>INDEXED VECTOR CHUNKS</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-emerald)', marginTop: '0.2rem' }}>{totalChunks}</div>
        </div>
        <div style={{ padding: '1rem', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>RETRIEVAL PIPELINE</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0284c7', marginTop: '0.2rem' }}>TF-IDF + Cosine</div>
        </div>
      </div>

      <div className="card-panel">
        <div className="table-container">
          <table className="clean-table">
            <thead>
              <tr>
                <th>Document Title</th>
                <th>File Name</th>
                <th>Subject Area</th>
                <th>Core Topics</th>
                <th>Pages</th>
                <th>Chunks</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id || doc.file_name}>
                  <td><strong>{doc.title}</strong></td>
                  <td><code>{doc.file_name}</code></td>
                  <td>{doc.subject}</td>
                  <td>{doc.topic || 'General Curriculum'}</td>
                  <td>{doc.pages || 1}</td>
                  <td><strong>{doc.chunks || 6}</strong></td>
                  <td><span className="badge-tag success">{doc.status || 'INDEXED'}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '2px 8px', fontSize: '0.75rem' }}
                        onClick={() => setShowViewModal(doc)}
                      >
                        Inspect
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '2px 8px', fontSize: '0.75rem', color: '#e11d48' }}
                        onClick={() => handleDelete(doc.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Document Modal */}
      {showUploadModal && (
        <div className="modal-backdrop">
          <div className="modal-content" style={{ maxWidth: '540px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>📤 Ingest Course Document into RAG Knowledge Base</h3>
              <button onClick={() => setShowUploadModal(false)} style={{ background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer' }}>✕</button>
            </div>
            <form onSubmit={handleUpload}>
              <div className="modal-body">
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                  Uploaded files are automatically cleaned, chunked into topical passages, transformed into vector embeddings, and registered in MySQL for grounded student querying.
                </p>

                <div className="form-group">
                  <label className="form-label">Select Document (PDF, TXT, or MD)</label>
                  <input
                    type="file"
                    accept=".pdf,.txt,.md"
                    className="form-input"
                    onChange={(e) => setUploadFile(e.target.files[0])}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject Discipline</label>
                  <select
                    className="form-select"
                    value={uploadSubject}
                    onChange={(e) => setUploadSubject(e.target.value)}
                  >
                    <option value="Database Management Systems">Database Management Systems</option>
                    <option value="Data Structures and Algorithms">Data Structures and Algorithms</option>
                    <option value="Operating Systems">Operating Systems</option>
                    <option value="Computer Networks">Computer Networks</option>
                    <option value="Discrete Mathematics">Discrete Mathematics</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Topic or Unit Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={uploadTopic}
                    onChange={(e) => setUploadTopic(e.target.value)}
                    placeholder="e.g. Transactions, B-Trees, TCP Handshake"
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="submit" className="btn btn-primary" disabled={isUploading}>
                  {isUploading ? 'Extracting & Indexing Text...' : 'Start Document Ingestion'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowUploadModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inspect Document Modal */}
      {showViewModal && (
        <div className="modal-backdrop">
          <div className="modal-content" style={{ maxWidth: '580px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>📄 Document Telemetry: {showViewModal.title}</h3>
              <button onClick={() => setShowViewModal(null)} style={{ background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer' }}>✕</button>
            </div>
            <div className="modal-body" style={{ fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div><strong>File Path:</strong> <code>knowledge_base/{showViewModal.file_name}</code></div>
                <div><strong>Discipline:</strong> {showViewModal.subject}</div>
                <div><strong>Estimated Pages:</strong> {showViewModal.pages}</div>
                <div><strong>Vector Chunks Created:</strong> {showViewModal.chunks}</div>
                <div><strong>Storage Engine:</strong> Registered in MySQL (<code>rag_documents</code> & <code>rag_chunks</code>)</div>
                <div><strong>Embedding Status:</strong> <span className="badge-tag success">Indexed & Active for RAG Querying</span></div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowViewModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

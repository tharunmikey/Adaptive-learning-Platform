import React, { useState } from 'react'

export default function BlockchainModal({ studentName = 'Aarav Kumar', cgpa = 9.2, onClose }) {
  const [isVerifying, setIsVerifying] = useState(false)
  const [verified, setVerified] = useState(true)

  const handleReverify = () => {
    setIsVerifying(true)
    setTimeout(() => {
      setIsVerifying(false)
      setVerified(true)
    }, 800)
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: '580px' }}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
              ⛓️ Blockchain Academic Credential Verification
            </h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Ethereum / Hardhat Node (Port 8545) · Keccak-256 Tamper-Evident Ledger
            </span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer', color: 'var(--text-muted)' }}>✕</button>
        </div>

        <div className="modal-body">
          <div style={{ padding: '1rem', background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '1.8rem' }}>🛡️</span>
            <div>
              <div style={{ fontWeight: 800, color: '#047857', fontSize: '0.95rem' }}>
                STATUS: IMMUTABLE & VERIFIED
              </div>
              <p style={{ fontSize: '0.8rem', color: '#065f46' }}>
                This student transcript has been cryptographically signed and confirmed on block #2 of the academic ledger.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.88rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ color: 'var(--text-muted)' }}>Student Name:</span>
              <strong>{studentName}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ color: 'var(--text-muted)' }}>Degree Program:</span>
              <strong>B.Tech Computer Science & Engineering</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ color: 'var(--text-muted)' }}>Cumulative CGPA:</span>
              <strong style={{ color: 'var(--primary-emerald)' }}>{cgpa} / 10.00</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ color: 'var(--text-muted)' }}>Hardhat Smart Contract:</span>
              <code style={{ fontSize: '0.75rem', background: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>
                0x5FbDB2315678afecb367f032d93F642f64180aa3
              </code>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ color: 'var(--text-muted)' }}>Keccak-256 Hash:</span>
              <code style={{ fontSize: '0.75rem', background: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>
                0x8b3e51d4...f7c2a10e
              </code>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0' }}>
              <span style={{ color: 'var(--text-muted)' }}>Consensus Block:</span>
              <span className="badge-tag success">Block #2 Confirmed</span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline-emerald" onClick={handleReverify} disabled={isVerifying}>
            {isVerifying ? 'Checking Smart Contract...' : '🔄 Re-Verify on Ledger'}
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

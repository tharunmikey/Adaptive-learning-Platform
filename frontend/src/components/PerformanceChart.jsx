import React, { useState } from 'react'

export function SubjectBarChart({ data = [] }) {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const height = 220
  const maxScore = 100
  const barWidth = 42

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <svg viewBox={`0 0 ${Math.max(450, data.length * 90)} ${height}`} style={{ width: '100%', height: '220px' }}>
        {/* Horizontal grid lines */}
        {[0, 25, 50, 75, 100].map((val) => {
          const y = height - 40 - (val / maxScore) * (height - 60)
          return (
            <g key={val}>
              <line x1="40" y1={y} x2="100%" y2={y} stroke="#f1f5f9" strokeDasharray="3 3" />
              <text x="15" y={y + 4} fontSize="11" fill="#94a3b8" fontFamily="sans-serif">{val}%</text>
            </g>
          )
        })}

        {/* Bars */}
        {data.map((item, idx) => {
          const score = item.score || 0
          const barHeight = (score / maxScore) * (height - 60)
          const x = 50 + idx * 85
          const y = height - 40 - barHeight
          const isHovered = hoveredIdx === idx
          const fill = score < 70 ? '#f59e0b' : score < 60 ? '#f43f5e' : '#059669'

          return (
            <g
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx="6"
                fill={fill}
                opacity={isHovered ? 0.9 : 0.8}
                style={{ transition: 'all 0.2s' }}
              />
              <text
                x={x + barWidth / 2}
                y={y - 8}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#1e293b"
              >
                {score}%
              </text>
              <text
                x={x + barWidth / 2}
                y={height - 20}
                textAnchor="middle"
                fontSize="11"
                fill="#64748b"
                fontWeight="500"
              >
                {item.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function TrendLineChart({ points = [78, 82, 85, 84, 89, 92], labels = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6'] }) {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const height = 180
  const width = 450
  const maxVal = 100
  const minVal = 60

  const coords = points.map((val, idx) => {
    const x = 40 + (idx / (points.length - 1)) * (width - 70)
    const y = height - 35 - ((val - minVal) / (maxVal - minVal)) * (height - 60)
    return { x, y, val, label: labels[idx] }
  })

  const pathD = coords.reduce((acc, pt, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`, '')

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '180px' }}>
        {/* Fill area */}
        <path
          d={`${pathD} L ${coords[coords.length - 1].x} ${height - 35} L ${coords[0].x} ${height - 35} Z`}
          fill="rgba(5, 150, 105, 0.08)"
        />
        {/* Line */}
        <path d={pathD} fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Data points */}
        {coords.map((pt, i) => (
          <g key={i} onMouseEnter={() => setHoveredIdx(i)} onMouseLeave={() => setHoveredIdx(null)}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={hoveredIdx === i ? 6 : 4}
              fill="#059669"
              stroke="#ffffff"
              strokeWidth="2"
              style={{ cursor: 'pointer', transition: 'r 0.15s' }}
            />
            <text x={pt.x} y={height - 15} textAnchor="middle" fontSize="11" fill="#64748b">
              {pt.label}
            </text>
            {hoveredIdx === i && (
              <text x={pt.x} y={pt.y - 10} textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
                {pt.val}%
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  )
}

export function DoughnutRiskChart({ low = 18, medium = 6, high = 3 }) {
  const total = low + medium + high
  const lowAngle = (low / total) * 360
  const medAngle = (medium / total) * 360

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', padding: '1rem' }}>
      <div style={{ position: 'relative', width: '140px', height: '140px' }}>
        <svg viewBox="0 0 40 40" style={{ transform: 'rotate(-90deg)', width: '140px', height: '140px' }}>
          <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#10b981" strokeWidth="6" strokeDasharray={`${(low/total)*100} ${100 - (low/total)*100}`} strokeDashoffset="0" />
          <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#f59e0b" strokeWidth="6" strokeDasharray={`${(medium/total)*100} ${100 - (medium/total)*100}`} strokeDashoffset={`-${(low/total)*100}`} />
          <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#e11d48" strokeWidth="6" strokeDasharray={`${(high/total)*100} ${100 - (high/total)*100}`} strokeDashoffset={`-${((low+medium)/total)*100}`} />
        </svg>
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>{total}</span>
          <span style={{ fontSize: '0.7rem', color: '#64748b' }}>Students</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
          <span>Low Risk: <strong>{low} ({Math.round(low/total*100)}%)</strong></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
          <span>Moderate Risk: <strong>{medium} ({Math.round(medium/total*100)}%)</strong></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#e11d48' }} />
          <span>High Risk: <strong>{high} ({Math.round(high/total*100)}%)</strong></span>
        </div>
      </div>
    </div>
  )
}

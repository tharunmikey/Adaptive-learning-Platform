import React from 'react'

export default function DashboardCard({ title, value, icon, color = 'emerald', badge, benchmark }) {
  return (
    <div className="metric-card">
      <div className="metric-header">
        <span className="metric-title">{title}</span>
        <div className={`metric-icon-box ${color}`}>{icon}</div>
      </div>
      <div className="metric-value">{value}</div>
      {(badge || benchmark) && (
        <div className="metric-footer">
          {badge && <span className={`badge-tag ${badge.type || 'success'}`}>{badge.text}</span>}
          {benchmark && <span>{benchmark}</span>}
        </div>
      )}
    </div>
  )
}

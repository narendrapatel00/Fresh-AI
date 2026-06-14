import { motion } from 'framer-motion'

export default function SafetyMeter({ level, score }) {
  const segments = [
    { label: '🟢 Safe', color: '#00ff88', range: [75, 100] },
    { label: '🟡 Consume Soon', color: '#ffbb00', range: [45, 74] },
    { label: '🔴 Potentially Unsafe', color: '#ff4444', range: [0, 44] },
  ]

  const active = score >= 75 ? 0 : score >= 45 ? 1 : 2
  const colors = ['#00ff88', '#ffbb00', '#ff4444']
  const color = colors[active]

  // Gauge arc: 180° arc from left to right
  const needleAngle = -90 + (score / 100) * 180

  return (
    <div style={{ textAlign: 'center' }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, color: 'rgba(240,244,248,0.5)', marginBottom: 20, letterSpacing: 1, textTransform: 'uppercase' }}>
        Food Safety Risk Meter
      </h3>

      {/* Gauge */}
      <div style={{ position: 'relative', width: 200, height: 110, margin: '0 auto 20px' }}>
        <svg width={200} height={110} viewBox="0 0 200 110">
          {/* Background segments */}
          {/* Danger segment (left) */}
          <path d="M 20 100 A 80 80 0 0 1 60 27" fill="none" stroke="rgba(255,68,68,0.2)" strokeWidth={14} strokeLinecap="round" />
          {/* Warning segment (middle) */}
          <path d="M 60 27 A 80 80 0 0 1 140 27" fill="none" stroke="rgba(255,187,0,0.2)" strokeWidth={14} strokeLinecap="round" />
          {/* Safe segment (right) */}
          <path d="M 140 27 A 80 80 0 0 1 180 100" fill="none" stroke="rgba(0,255,136,0.2)" strokeWidth={14} strokeLinecap="round" />

          {/* Active glow segment based on score */}
          {score < 45 && <path d="M 20 100 A 80 80 0 0 1 60 27" fill="none" stroke="#ff4444" strokeWidth={14} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 8px #ff4444)' }} />}
          {score >= 45 && score < 75 && <path d="M 60 27 A 80 80 0 0 1 140 27" fill="none" stroke="#ffbb00" strokeWidth={14} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 8px #ffbb00)' }} />}
          {score >= 75 && <path d="M 140 27 A 80 80 0 0 1 180 100" fill="none" stroke="#00ff88" strokeWidth={14} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 12px #00ff88)' }} />}

          {/* Needle */}
          <motion.g
            style={{ transformOrigin: '100px 100px' }}
            initial={{ rotate: -90 }}
            animate={{ rotate: needleAngle }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
          >
            <line x1={100} y1={100} x2={100} y2={30} stroke={color} strokeWidth={3} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
          </motion.g>
          <circle cx={100} cy={100} r={8} fill={color} style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
        </svg>
      </div>

      {/* Status badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '10px 20px', borderRadius: 50,
          background: `rgba(${active === 0 ? '0,255,136' : active === 1 ? '255,187,0' : '255,68,68'},0.12)`,
          border: `1px solid ${color}44`,
          fontSize: 14, fontWeight: 700, color,
        }}
      >
        {segments[active].label}
      </motion.div>

      {/* Score */}
      <div style={{ marginTop: 12, fontSize: 12, color: 'rgba(240,244,248,0.4)' }}>
        Safety Index: <span style={{ color, fontWeight: 600 }}>{score}/100</span>
      </div>
    </div>
  )
}

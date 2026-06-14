import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STEPS = [
  { label: 'Uploading Image...', icon: '📤', duration: 600 },
  { label: 'Scanning Food...', icon: '🔍', duration: 900 },
  { label: 'Analyzing Texture...', icon: '🔬', duration: 900 },
  { label: 'Checking Freshness...', icon: '🌿', duration: 900 },
  { label: 'Evaluating Safety...', icon: '🛡️', duration: 800 },
  { label: 'Generating Report...', icon: '📊', duration: 600 },
]

export default function ScanAnimation({ onComplete, imageUrl }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [scanY, setScanY] = useState(0)

  useEffect(() => {
    let currentStep = 0
    let elapsed = 0
    const total = STEPS.reduce((s, step) => s + step.duration, 0)
    let stepStart = 0

    const interval = setInterval(() => {
      elapsed += 50
      setProgress(Math.min(99, (elapsed / total) * 100))
      setScanY((prev) => (prev + 2) % 100)

      // Advance steps
      const stepElapsed = elapsed - stepStart
      if (currentStep < STEPS.length - 1 && stepElapsed >= STEPS[currentStep].duration) {
        stepStart += STEPS[currentStep].duration
        currentStep++
        setStepIndex(currentStep)
      }

      if (elapsed >= total) {
        clearInterval(interval)
        setProgress(100)
        setTimeout(() => onComplete?.(), 400)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        gap: 32, padding: '40px 20px',
      }}
    >
      {/* Scan viewport */}
      <div style={{ position: 'relative', width: 280, height: 280, borderRadius: 20, overflow: 'hidden' }}>
        {imageUrl && (
          <img src={imageUrl} alt="Scanning" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }} />
        )}

        {/* Corner brackets */}
        {['tl','tr','bl','br'].map(corner => (
          <div key={corner} style={{
            position: 'absolute',
            top: corner.startsWith('t') ? 12 : 'auto',
            bottom: corner.startsWith('b') ? 12 : 'auto',
            left: corner.endsWith('l') ? 12 : 'auto',
            right: corner.endsWith('r') ? 12 : 'auto',
            width: 28, height: 28,
            borderTop: corner.startsWith('t') ? '3px solid #00ff88' : 'none',
            borderBottom: corner.startsWith('b') ? '3px solid #00ff88' : 'none',
            borderLeft: corner.endsWith('l') ? '3px solid #00ff88' : 'none',
            borderRight: corner.endsWith('r') ? '3px solid #00ff88' : 'none',
            boxShadow: '0 0 12px rgba(0,255,136,0.6)',
          }} />
        ))}

        {/* Scan line */}
        <motion.div
          animate={{ top: ['5%', '95%', '5%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute', left: 0, right: 0, height: 3,
            background: 'linear-gradient(90deg, transparent, #00ff88, transparent)',
            boxShadow: '0 0 20px rgba(0,255,136,0.8)',
          }}
        />

        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(0,255,136,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.04) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }} />

        {/* AI badge */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          textAlign: 'center',
        }}>
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              background: 'rgba(0,255,136,0.15)', backdropFilter: 'blur(12px)',
              border: '1px solid rgba(0,255,136,0.4)', borderRadius: 12,
              padding: '8px 16px', fontSize: 13, fontWeight: 600, color: '#00ff88',
            }}
          >
            🤖 AI SCANNING
          </motion.div>
        </div>
      </div>

      {/* Step display */}
      <div style={{ textAlign: 'center', minHeight: 60 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={stepIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>{STEPS[stepIndex].icon}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#00ff88' }}>{STEPS[stepIndex].label}</div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div style={{ display: 'flex', gap: 4, justifyContent: 'center', marginTop: 12 }}>
          {STEPS.map((_, i) => (
            <motion.div
              key={i}
              animate={{ scale: i === stepIndex ? 1.4 : 1, opacity: i <= stepIndex ? 1 : 0.3 }}
              style={{
                width: 8, height: 8, borderRadius: '50%',
                background: i <= stepIndex ? '#00ff88' : 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ width: '100%', maxWidth: 360 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: 'rgba(240,244,248,0.5)' }}>Analysis Progress</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#00ff88' }}>{Math.round(progress)}%</span>
        </div>
        <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #00ff88, #00d4ff)',
              borderRadius: 4,
              boxShadow: '0 0 12px rgba(0,255,136,0.5)',
            }}
          />
        </div>
      </div>
    </motion.div>
  )
}

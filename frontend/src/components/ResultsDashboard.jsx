import { motion } from 'framer-motion'
import { useRef } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import ScoreRing from './ScoreRing'
import SafetyMeter from './SafetyMeter'
import { Download, CheckCircle, AlertTriangle, XCircle, Leaf, Clock, Zap, Apple } from 'lucide-react'
import toast from 'react-hot-toast'

function StatCard({ icon, label, value, color = '#00ff88' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass card-hover"
      style={{ borderRadius: 16, padding: '16px 20px', border: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <div style={{ color, opacity: 0.8 }}>{icon}</div>
        <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(240,244,248,0.4)', textTransform: 'uppercase', letterSpacing: 1 }}>{label}</span>
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, color }}>{value}</div>
    </motion.div>
  )
}

function NutritionBar({ label, value, max, unit, color }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: 'rgba(240,244,248,0.6)' }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color }}>{value}{unit}</span>
      </div>
      <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, (value / max) * 100)}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
          style={{ height: '100%', background: color, borderRadius: 4, boxShadow: `0 0 8px ${color}66` }}
        />
      </div>
    </div>
  )
}

export default function ResultsDashboard({ result, imageUrl }) {
  const reportRef = useRef()

  const downloadPDF = async () => {
    toast.loading('Generating PDF report...')
    try {
      const canvas = await html2canvas(reportRef.current, { backgroundColor: '#030712', scale: 1.5 })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      
      pdf.setFillColor(3, 7, 18)
      pdf.rect(0, 0, 210, 297, 'F')
      
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, Math.min(pdfHeight, 297))
      pdf.save(`FreshAI-Report-${result.detectedFood}-${Date.now()}.pdf`)
      toast.dismiss()
      toast.success('PDF report downloaded!')
    } catch (e) {
      toast.dismiss()
      toast.error('PDF generation failed')
    }
  }

  const statusConfig = {
    'Fresh': { icon: <CheckCircle size={20} />, color: '#00ff88', bg: 'rgba(0,255,136,0.1)', border: 'rgba(0,255,136,0.3)' },
    'Okay / Consume Soon': { icon: <AlertTriangle size={20} />, color: '#ffbb00', bg: 'rgba(255,187,0,0.1)', border: 'rgba(255,187,0,0.3)' },
    'Avoid / Spoiled': { icon: <XCircle size={20} />, color: '#ff4444', bg: 'rgba(255,68,68,0.1)', border: 'rgba(255,68,68,0.3)' },
  }
  const sc = statusConfig[result.status] || statusConfig['Fresh']

  return (
    <div>
      <div ref={reportRef}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass"
          style={{ borderRadius: 20, padding: 24, marginBottom: 20, border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
            {imageUrl && (
              <img src={imageUrl} alt="Analyzed food" style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 12, flexShrink: 0 }} />
            )}
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                <h2 style={{ fontSize: 24, fontWeight: 800 }}>{result.detectedFood}</h2>
                <span style={{
                  padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                  background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)', color: '#a855f7'
                }}>
                  {result.category}
                </span>
              </div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '8px 16px', borderRadius: 50,
                background: sc.bg, border: `1px solid ${sc.border}`,
                color: sc.color, fontSize: 15, fontWeight: 700, marginBottom: 10,
              }}>
                {sc.icon} {result.status}
              </div>
              <div style={{ fontSize: 13, color: 'rgba(240,244,248,0.4)' }}>
                Confidence: <span style={{ color: '#00d4ff', fontWeight: 600 }}>{result.confidence}%</span>
                &nbsp;·&nbsp; Analyzed {new Date(result.analyzedAt).toLocaleTimeString()}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Score rings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass"
          style={{ borderRadius: 20, padding: 24, marginBottom: 20, border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'rgba(240,244,248,0.5)', marginBottom: 24, letterSpacing: 1, textTransform: 'uppercase' }}>Quality Scores</h3>
          <div style={{ display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap' }}>
            <ScoreRing score={result.freshnessScore} label="Freshness" color="#00ff88" size={130} />
            <ScoreRing score={result.qualityScore} label="Quality" color="#00d4ff" size={130} />
            <ScoreRing score={result.safetyScore} label="Safety" color={result.safetyScore >= 75 ? '#00ff88' : result.safetyScore >= 45 ? '#ffbb00' : '#ff4444'} size={130} />
            <ScoreRing score={result.confidence} label="Confidence" color="#a855f7" size={130} />
          </div>
        </motion.div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 20 }}>
          <StatCard icon={<Apple size={18} />} label="Quality" value={result.qualityLabel} color="#00ff88" />
          <StatCard icon={<Leaf size={18} />} label="Ripeness" value={result.ripeness} color="#00d4ff" />
          <StatCard icon={<Clock size={18} />} label="Shelf Life" value={result.shelfLife} color="#a855f7" />
          <StatCard icon={<Zap size={18} />} label="Calories" value={`${result.nutrition.calories} kcal`} color="#ffbb00" />
        </div>

        {/* Safety meter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass"
          style={{ borderRadius: 20, padding: 24, marginBottom: 20, border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center' }}
        >
          <SafetyMeter level={result.safetyLevel} score={result.safetyScore} />
        </motion.div>

        {/* Nutrition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass"
          style={{ borderRadius: 20, padding: 24, marginBottom: 20, border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'rgba(240,244,248,0.5)', marginBottom: 20, letterSpacing: 1, textTransform: 'uppercase' }}>
            🧬 Nutrition Insights (per 100g)
          </h3>
          <NutritionBar label="Calories" value={result.nutrition.calories} max={500} unit=" kcal" color="#ff8800" />
          <NutritionBar label="Protein" value={result.nutrition.protein} max={30} unit="g" color="#00d4ff" />
          <NutritionBar label="Carbohydrates" value={result.nutrition.carbs} max={60} unit="g" color="#a855f7" />
          <NutritionBar label="Fiber" value={result.nutrition.fiber} max={10} unit="g" color="#00ff88" />
          <NutritionBar label="Sugar" value={result.nutrition.sugar} max={50} unit="g" color="#ffbb00" />
          <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {result.nutrition.vitamins.map(v => (
              <span key={v} style={{
                padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)', color: '#00d4ff'
              }}>
                Vitamin {v}
              </span>
            ))}
          </div>
        </motion.div>

        {/* AI Explainability */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass"
          style={{ borderRadius: 20, padding: 24, marginBottom: 20, border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'rgba(240,244,248,0.5)', marginBottom: 20, letterSpacing: 1, textTransform: 'uppercase' }}>
            🧠 Why AI Made This Prediction
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {result.positiveFactors.length > 0 && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#00ff88', marginBottom: 10 }}>✅ Positive Signals</div>
                {result.positiveFactors.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8, fontSize: 13, color: 'rgba(240,244,248,0.7)' }}
                  >
                    <span style={{ color: '#00ff88', flexShrink: 0 }}>›</span> {f}
                  </motion.div>
                ))}
              </div>
            )}
            {result.negativeFactors.length > 0 && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#ff4444', marginBottom: 10 }}>⚠️ Concern Signals</div>
                {result.negativeFactors.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8, fontSize: 13, color: 'rgba(240,244,248,0.7)' }}
                  >
                    <span style={{ color: '#ff4444', flexShrink: 0 }}>›</span> {f}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass"
          style={{ borderRadius: 20, padding: 24, marginBottom: 20, border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'rgba(240,244,248,0.5)', marginBottom: 16, letterSpacing: 1, textTransform: 'uppercase' }}>
            💡 Smart Recommendations
          </h3>
          {result.recommendations.map((rec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              style={{
                display: 'flex', alignItems: 'flex-start', gap: 12,
                padding: '12px 16px', borderRadius: 10, marginBottom: 10,
                background: 'rgba(0,255,136,0.04)', border: '1px solid rgba(0,255,136,0.1)',
              }}
            >
              <span style={{ fontSize: 18, flexShrink: 0 }}>→</span>
              <span style={{ fontSize: 14, color: 'rgba(240,244,248,0.8)', lineHeight: 1.5 }}>{rec}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Download PDF */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={downloadPDF}
        className="btn-neon"
        style={{
          width: '100%', padding: '16px 24px', borderRadius: 14, fontSize: 15,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}
      >
        <Download size={20} /> Download PDF Report
      </motion.button>
    </div>
  )
}

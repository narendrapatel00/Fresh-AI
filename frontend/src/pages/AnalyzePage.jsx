import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import UploadZone from '../components/UploadZone'
import ScanAnimation from '../components/ScanAnimation'
import ResultsDashboard from '../components/ResultsDashboard'
import useStore from '../store/useStore'
import { analyzeImageColors, generateAnalysis } from '../utils/analyzer'
import toast from 'react-hot-toast'

export default function AnalyzePage() {
  const [imageUrl, setImageUrl] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [phase, setPhase] = useState('upload') // upload | scanning | results
  const { addAnalysis } = useStore()

  const handleImageReady = useCallback((url, file) => {
    setImageUrl(url)
    setImageFile(file)
    setPhase('upload')
  }, [])

  const handleAnalyze = async () => {
    if (!imageUrl) { toast.error('Please upload a food image first'); return }
    setPhase('scanning')
  }

  const handleScanComplete = async () => {
    try {
      const colorData = await analyzeImageColors(imageUrl)
      const result = generateAnalysis(colorData, imageFile?.name || '')
      result.imageUrl = imageUrl
      addAnalysis(result)
      useStore.getState().setCurrentAnalysis(result)
      setPhase('results')
    } catch (e) {
      toast.error('Analysis failed. Please try again.')
      setPhase('upload')
    }
  }

  const handleReset = () => {
    setImageUrl(null)
    setImageFile(null)
    setPhase('upload')
    useStore.getState().setCurrentAnalysis(null)
  }

  const currentAnalysis = useStore(s => s.currentAnalysis)

  return (
    <div style={{ paddingTop: 64, minHeight: '100vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '8px 16px', borderRadius: 50, marginBottom: 16,
            background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)',
          }}>
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>⚙️</motion.span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#00ff88' }}>AI Food Analyzer</span>
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 900, marginBottom: 12 }}>
            Analyze Your <span className="gradient-text">Food Quality</span>
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(240,244,248,0.5)', maxWidth: 500, margin: '0 auto' }}>
            Upload a food image and get instant AI-powered freshness, quality & safety analysis
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {phase === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass"
              style={{ borderRadius: 24, padding: 32, border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <UploadZone onImageReady={handleImageReady} disabled={false} />

              {imageUrl && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ marginTop: 28 }}
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAnalyze}
                    className="btn-neon"
                    style={{
                      width: '100%', padding: '18px 24px', borderRadius: 14, fontSize: 17,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
                    }}
                  >
                    <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>🔬</motion.span>
                    Start AI Analysis
                  </motion.button>

                  {/* Tips */}
                  <div style={{ marginTop: 20, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    {['🍎 Works with fruits', '🥦 Vegetables', '🍕 Cooked food', '📦 Packaged items'].map(tip => (
                      <span key={tip} style={{
                        padding: '6px 14px', borderRadius: 20, fontSize: 12,
                        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                        color: 'rgba(240,244,248,0.5)',
                      }}>{tip}</span>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {phase === 'scanning' && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass"
              style={{ borderRadius: 24, border: '1px solid rgba(0,255,136,0.15)', overflow: 'hidden' }}
            >
              <div style={{
                background: 'linear-gradient(135deg, rgba(0,255,136,0.05), rgba(0,212,255,0.05))',
                padding: 4, borderRadius: 24,
              }}>
                <ScanAnimation onComplete={handleScanComplete} imageUrl={imageUrl} />
              </div>
            </motion.div>
          )}

          {phase === 'results' && currentAnalysis && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <ResultsDashboard result={currentAnalysis} imageUrl={imageUrl} />

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleReset}
                style={{
                  marginTop: 16, width: '100%', padding: '14px 24px', borderRadius: 14, fontSize: 15,
                  background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(240,244,248,0.5)', cursor: 'pointer', fontWeight: 500,
                  transition: 'all 0.2s ease',
                }}
              >
                🔄 Analyze Another Food
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

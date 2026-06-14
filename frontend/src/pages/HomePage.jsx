import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, TrendingUp, Brain } from 'lucide-react'

const HeroScene = lazy(() => import('../components/HeroScene'))

const features = [
  { icon: <Brain size={28} />, title: 'AI Vision Analysis', desc: 'Advanced computer vision analyzes color, texture, and surface patterns to detect freshness.', color: '#00ff88' },
  { icon: <Shield size={28} />, title: 'Safety Assessment', desc: 'Real-time food safety risk meter with 3-tier classification — Safe, Caution, Unsafe.', color: '#00d4ff' },
  { icon: <TrendingUp size={28} />, title: 'Nutrition Insights', desc: 'Estimated calories, macros, vitamins, and minerals based on detected food category.', color: '#a855f7' },
  { icon: <Zap size={28} />, title: 'Shelf Life Prediction', desc: 'Smart prediction of remaining freshness life based on visual quality indicators.', color: '#ffbb00' },
]

const stats = [
  { value: '98%', label: 'Accuracy Rate' },
  { value: '50+', label: 'Food Categories' },
  { value: '<2s', label: 'Analysis Time' },
  { value: '100%', label: 'Free to Use' },
]

const foodEmojis = ['🍎', '🥭', '🍌', '🍊', '🥦', '🍇', '🍓', '🥕', '🥑', '🍞']

export default function HomePage() {
  return (
    <div style={{ paddingTop: 64 }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        {/* 3D Canvas */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>

        {/* Grid bg */}
        <div className="grid-pattern" style={{ position: 'absolute', inset: 0, opacity: 0.5 }} />

        {/* Gradient overlays */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 20% 50%, rgba(0,255,136,0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(168,85,247,0.05) 0%, transparent 60%)',
        }} />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 200,
          background: 'linear-gradient(to bottom, transparent, #030712)',
        }} />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 1280, margin: '0 auto', padding: '0 24px', width: '100%' }}>
          <div style={{ maxWidth: 680 }}>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '8px 16px', borderRadius: 50, marginBottom: 24,
                background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)',
              }}
            >
              <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                🤖
              </motion.span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#00ff88' }}>AI-Powered Food Analysis</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 900, lineHeight: 1.1, marginBottom: 24 }}
            >
              Know If Your{' '}
              <span className="gradient-text">Food Is Fresh</span>{' '}
              Instantly
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ fontSize: 18, color: 'rgba(240,244,248,0.6)', marginBottom: 40, lineHeight: 1.7, maxWidth: 540 }}
            >
              Upload any food image and our AI instantly analyzes freshness, quality, ripeness,
              safety level, nutrition, and shelf life — powered by advanced computer vision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
            >
              <Link to="/analyze" style={{ textDecoration: 'none' }}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-neon"
                  style={{
                    padding: '16px 36px', borderRadius: 14, fontSize: 16,
                    display: 'flex', alignItems: 'center', gap: 10,
                  }}
                >
                  🔬 Analyze Food Now <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link to="/compare" style={{ textDecoration: 'none' }}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: '16px 28px', borderRadius: 14, fontSize: 16,
                    background: 'transparent', border: '1px solid rgba(255,255,255,0.15)',
                    color: '#f0f4f8', cursor: 'pointer', fontWeight: 600,
                    transition: 'all 0.2s ease',
                  }}
                >
                  ⚖️ Compare Foods
                </motion.button>
              </Link>
            </motion.div>

            {/* Food emoji strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              style={{ display: 'flex', gap: 12, marginTop: 48, flexWrap: 'wrap' }}
            >
              {foodEmojis.map((emoji, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.05, type: 'spring' }}
                  whileHover={{ scale: 1.4, rotate: 10 }}
                  style={{ fontSize: 28, cursor: 'default' }}
                >
                  {emoji}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '80px 24px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 24 }}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass card-hover"
              style={{ borderRadius: 20, padding: '32px 24px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div className="gradient-text" style={{ fontSize: 44, fontWeight: 900, marginBottom: 8 }}>{stat.value}</div>
              <div style={{ fontSize: 14, color: 'rgba(240,244,248,0.5)', fontWeight: 500 }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '0 24px 100px', maxWidth: 1280, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, marginBottom: 16 }}>
            Powered by <span className="gradient-text">Advanced AI</span>
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(240,244,248,0.5)', maxWidth: 500, margin: '0 auto' }}>
            Our multi-model AI pipeline delivers comprehensive food quality analysis in seconds
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass card-hover"
              style={{ borderRadius: 20, padding: 28, border: '1px solid rgba(255,255,255,0.08)', position: 'relative', overflow: 'hidden' }}
            >
              <div style={{
                position: 'absolute', top: -40, right: -40, width: 120, height: 120, borderRadius: '50%',
                background: `radial-gradient(circle, ${f.color}15, transparent 70%)`,
              }} />
              <div style={{
                width: 56, height: 56, borderRadius: 14, marginBottom: 20,
                background: `${f.color}15`, border: `1px solid ${f.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: f.color,
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: 'rgba(240,244,248,0.5)', lineHeight: 1.6 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '0 24px 100px', maxWidth: 1280, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="holo-border"
          style={{
            borderRadius: 24, padding: '60px 40px', textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(0,255,136,0.05), rgba(168,85,247,0.05))',
            position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(rgba(0,255,136,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.02) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }} />
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 48px)', fontWeight: 800, marginBottom: 16, position: 'relative' }}>
            Ready to Check Your Food? 🍏
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(240,244,248,0.5)', marginBottom: 32, position: 'relative' }}>
            Upload a photo and get instant AI analysis — completely free
          </p>
          <Link to="/analyze" style={{ textDecoration: 'none', position: 'relative' }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-neon"
              style={{ padding: '16px 40px', borderRadius: 14, fontSize: 16 }}
            >
              Get Started — It's Free ✨
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '40px 24px', textAlign: 'center' }}>
        <div className="gradient-text" style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>FreshAI</div>
        <p style={{ color: 'rgba(240,244,248,0.3)', fontSize: 13 }}>AI-Powered Food Freshness & Quality Analyzer</p>
      </footer>
    </div>
  )
}

import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Menu, X, Zap } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/analyze', label: 'Analyze' },
  { to: '/compare', label: 'Compare' },
  { to: '/history', label: 'History' },
  { to: '/analytics', label: 'Analytics' },
]

export default function Navbar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(3,7,18,0.85)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(0,255,136,0.1)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #00ff88, #00d4ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(0,255,136,0.4)',
          }}>
            <Zap size={20} color="#030712" fill="#030712" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: '-0.5px' }}>
            <span className="gradient-text">FreshAI</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 4 }} className="hidden-mobile">
          {navLinks.map(link => {
            const active = location.pathname === link.to
            return (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  textDecoration: 'none',
                  padding: '8px 16px',
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: active ? 600 : 400,
                  color: active ? '#00ff88' : 'rgba(240,244,248,0.6)',
                  background: active ? 'rgba(0,255,136,0.08)' : 'transparent',
                  border: active ? '1px solid rgba(0,255,136,0.2)' : '1px solid transparent',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* CTA */}
        <Link to="/analyze" style={{ textDecoration: 'none' }} className="hidden-mobile">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-neon"
            style={{ padding: '10px 24px', borderRadius: 10, fontSize: 14 }}
          >
            🔬 Analyze Food
          </motion.button>
        </Link>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', color: '#f0f4f8', cursor: 'pointer', display: 'none' }}
          className="mobile-menu-btn"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            padding: '16px 24px 24px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', flexDirection: 'column', gap: 4,
          }}
        >
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              style={{
                textDecoration: 'none',
                padding: '12px 16px',
                borderRadius: 8,
                color: location.pathname === link.to ? '#00ff88' : 'rgba(240,244,248,0.7)',
                fontWeight: location.pathname === link.to ? 600 : 400,
                background: location.pathname === link.to ? 'rgba(0,255,136,0.08)' : 'transparent',
              }}
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  )
}

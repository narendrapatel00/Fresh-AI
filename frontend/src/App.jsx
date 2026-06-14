import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import AnalyzePage from './pages/AnalyzePage'
import ComparePage from './pages/ComparePage'
import HistoryPage from './pages/HistoryPage'
import AnalyticsPage from './pages/AnalyticsPage'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen" style={{ background: '#030712' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/analyze" element={<AnalyzePage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
        </Routes>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'rgba(10,15,30,0.95)',
              border: '1px solid rgba(0,255,136,0.2)',
              color: '#f0f4f8',
              backdropFilter: 'blur(20px)',
            },
          }}
        />
      </div>
    </BrowserRouter>
  )
}

export default App

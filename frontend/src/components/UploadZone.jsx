import { useCallback, useState, useRef } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Camera, X, ImageIcon } from 'lucide-react'
import Webcam from 'react-webcam'

export default function UploadZone({ onImageReady, disabled }) {
  const [preview, setPreview] = useState(null)
  const [showWebcam, setShowWebcam] = useState(false)
  const webcamRef = useRef(null)

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    onImageReady(url, file)
    setShowWebcam(false)
  }, [onImageReady])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.gif'] },
    maxFiles: 1,
    disabled,
  })

  const captureWebcam = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot()
    if (imageSrc) {
      setPreview(imageSrc)
      setShowWebcam(false)
      // Convert base64 to file-like object
      fetch(imageSrc).then(r => r.blob()).then(blob => {
        const file = new File([blob], 'webcam-capture.jpg', { type: 'image/jpeg' })
        onImageReady(imageSrc, file)
      })
    }
  }, [onImageReady])

  const clearImage = () => {
    setPreview(null)
    setShowWebcam(false)
  }

  return (
    <div style={{ width: '100%' }}>
      <AnimatePresence mode="wait">
        {showWebcam ? (
          <motion.div
            key="webcam"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{
              borderRadius: 20, overflow: 'hidden',
              border: '2px solid rgba(0,212,255,0.3)',
              position: 'relative',
            }}
          >
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              style={{ width: '100%', display: 'block', borderRadius: 18 }}
              videoConstraints={{ facingMode: 'environment' }}
            />
            <div style={{ position: 'absolute', bottom: 20, left: 0, right: 0, display: 'flex', gap: 12, justifyContent: 'center' }}>
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={captureWebcam}
                className="btn-neon"
                style={{ padding: '12px 28px', borderRadius: 12, fontSize: 15 }}
              >
                📸 Capture
              </motion.button>
              <button
                onClick={() => setShowWebcam(false)}
                style={{
                  padding: '12px 20px', borderRadius: 12, fontSize: 15,
                  background: 'rgba(255,68,68,0.15)', border: '1px solid rgba(255,68,68,0.3)',
                  color: '#ff4444', cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        ) : preview ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{ position: 'relative', borderRadius: 20, overflow: 'hidden' }}
          >
            <img src={preview} alt="Food preview" style={{ width: '100%', maxHeight: 380, objectFit: 'cover', display: 'block', borderRadius: 20 }} />
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 20,
              background: 'linear-gradient(to top, rgba(3,7,18,0.8) 0%, transparent 60%)',
            }} />
            {!disabled && (
              <button
                onClick={clearImage}
                style={{
                  position: 'absolute', top: 12, right: 12,
                  background: 'rgba(255,68,68,0.2)', border: '1px solid rgba(255,68,68,0.4)',
                  borderRadius: 8, padding: '6px 8px', cursor: 'pointer', color: '#ff4444',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <X size={16} />
              </button>
            )}
            <div style={{ position: 'absolute', bottom: 16, left: 16, fontSize: 13, color: 'rgba(240,244,248,0.7)' }}>
              ✅ Image ready for analysis
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              {...getRootProps()}
              style={{
                border: `2px dashed ${isDragActive ? '#00ff88' : 'rgba(255,255,255,0.15)'}`,
                borderRadius: 20, padding: '60px 24px',
                textAlign: 'center', cursor: 'pointer',
                background: isDragActive ? 'rgba(0,255,136,0.04)' : 'rgba(255,255,255,0.02)',
                transition: 'all 0.3s ease',
              }}
            >
              <input {...getInputProps()} />
              <motion.div
                animate={{ y: isDragActive ? -8 : 0 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: 'rgba(0,255,136,0.1)', border: '2px solid rgba(0,255,136,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                }}>
                  {isDragActive ? <ImageIcon size={32} color="#00ff88" /> : <Upload size={32} color="#00ff88" />}
                </div>
                <p style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, color: '#f0f4f8' }}>
                  {isDragActive ? 'Drop your food image here!' : 'Drop your food image here'}
                </p>
                <p style={{ fontSize: 14, color: 'rgba(240,244,248,0.5)', marginBottom: 20 }}>
                  or click to browse · JPG, PNG, WebP supported
                </p>
              </motion.div>
            </div>

            <div style={{ marginTop: 16, display: 'flex', gap: 12, justifyContent: 'center' }}>
              <motion.button
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={() => setShowWebcam(true)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '10px 20px', borderRadius: 10, fontSize: 14,
                  background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)',
                  color: '#00d4ff', cursor: 'pointer', fontWeight: 500,
                  transition: 'all 0.2s ease',
                }}
              >
                <Camera size={16} /> Use Webcam
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

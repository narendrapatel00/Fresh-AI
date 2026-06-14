// backend/server.js
const express = require('express');
const multer = require('multer');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Proxy to ML service
app.post('/api/analyze', upload.single('image'), async (req, res) => {
  try {
    const formData = new FormData();
    formData.append('file', req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });
    const mlResponse = await axios.post(`${process.env.ML_SERVICE_URL}/predict`, formData, {
      headers: formData.getHeaders(),
    });
    // Here you could also store the result in MongoDB
    res.json(mlResponse.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

const PORT = process.env.BACKEND_PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});

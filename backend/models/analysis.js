// backend/models/analysis.js
const mongoose = require('mongoose');

const AnalysisSchema = new mongoose.Schema({
  imageUrl: { type: String },
  detectedFood: { type: String },
  category: { type: String },
  freshnessScore: Number,
  qualityScore: Number,
  safetyScore: Number,
  ripeness: String,
  shelfLife: String,
  nutrition: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    fiber: Number,
    sugar: Number,
    vitamins: [String],
  },
  recommendations: [String],
  confidence: Number,
  analyzedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Analysis', AnalysisSchema);

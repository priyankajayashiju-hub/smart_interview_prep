const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI is not defined in environment variables');
  process.exit(1);
}
mongoose.set('strictQuery', false);
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
// Middleware
app.use(cors());
app.use(express.json());
// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'Smart Interview Prep API',
    timestamp: new Date().toISOString(),
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});
// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'Smart Interview Preparation System API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      health: '/api/health',
      users: '/api/users',
      profiles: '/api/profiles',
      interviews: '/api/interviews',
      generateQuestions: '/api/generate-questions',
      evaluateAnswers: '/api/evaluate-answers',
      dashboardStats: '/api/dashboard/stats'
    }
  });
});
// User Routes
app.get('/api/users', async (req, res) => {
  try {
    const User = mongoose.model('User', new mongoose.Schema({
      name: String,
      email: String,
      joinedDate: { type: Date, default: Date.now }
    }));
    const users = await User.find().sort({ joinedDate: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(🚀 Interview Prep API running on port );
  console.log(🏥 Health check: http://localhost:/api/health);
});

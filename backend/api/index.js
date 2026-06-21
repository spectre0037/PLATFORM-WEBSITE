import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// CORS Policy Rules Configuration
const allowedOrigins = [
  'http://localhost:3000',
  'https://agencyplatform.com' // Replace with your definitive production domain mapping later
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('CORS Policy Violation: Source origin rejected.'));
    }
  }
}));

// Express built-in JSON payload processing middleware
app.use(express.json());

// Base diagnostic baseline check route
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Port configuration for fallback local execution runs
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Micro-Engine running locally on http://localhost:${PORT}`);
  });
}

export default app;
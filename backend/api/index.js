import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import inquiryRouter from '../routes/inquiryRoutes.js';

dotenv.config();

const app = express();

const allowedOrigins = [
  'http://localhost:3000',
  'https://agencyplatform.com' 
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

app.use(express.json());

// Bind Enterprise Communication Routing Engines
app.use('/api/v1/inquiries', inquiryRouter);

// Diagnostic baseline check route
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Micro-Engine running locally on http://localhost:${PORT}`);
  });
}

export default app;
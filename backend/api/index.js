import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import inquiryRouter from '../routes/inquiryRoutes.js';
import paymentRouter from '../routes/paymentRoutes.js';
import { handleStripeWebhook } from '../controllers/paymentController.js';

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

// 1. CRITICAL STRIPE WEBHOOK RAW ENTRY ROUTE (Must run before global JSON middleware maps)
app.post('/api/v1/payments/webhook', express.raw({ type: 'application/json' }), handleStripeWebhook);

// 2. Global application data parsers for all standard JSON entities
app.use(express.json());

// 3. Operational Routing Ingestion Gateways
app.use('/api/v1/inquiries', inquiryRouter);
app.use('/api/v1/payments', paymentRouter);

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Micro-Engine running locally on http://localhost:${PORT}`);
  });
}

export default app;
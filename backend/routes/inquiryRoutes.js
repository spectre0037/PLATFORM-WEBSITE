import express from 'express';
import { handleInquiryProcessingNode } from '../controllers/inquiryController.js';

const router = express.Router();

// Route: /api/v1/inquiries/submit
router.post('/submit', handleInquiryProcessingNode);

export default router;
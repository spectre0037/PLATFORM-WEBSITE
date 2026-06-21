import express from 'express';
import { createPaymentIntent, downloadSourceCodeAsset } from '../controllers/paymentController.js';

const router = express.Router();

router.post('/create-intent', createPaymentIntent);
router.get('/download/:orderId/:productId/:userId', downloadSourceCodeAsset);

export default router;
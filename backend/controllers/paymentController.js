import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
import { pool } from '../config/db.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Initialize Supabase Admin client with service key privileges to bypass public restrictions
const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

/**
 * Phase 1: Initialize Payment Intent & Store Pending Order Ledger Records
 */
export const createPaymentIntent = async (req, res) => {
  const { productId, userId } = req.body;

  if (!productId || !userId) {
    return res.status(400).json({ error: 'Processing parameters structural layout missing.' });
  }

  try {
    // 1. Fetch current price index information on demand directly from the product table
    const productQuery = await pool.query(
      'SELECT price, title FROM products WHERE product_id = $1 AND is_active = true',
      [productId]
    );

    if (productQuery.rows.length === 0) {
      return res.status(404).json({ error: 'Target inventory item not found or deactivated.' });
    }

    const targetProduct = productQuery.rows[0];
    const internalStripeAmount = Math.round(targetProduct.price * 100); // Stripe parses currency integers as lowest denomination (cents)

    // 2. Mint isolated Stripe transaction parameters
    const paymentIntent = await stripe.paymentIntents.create({
      amount: internalStripeAmount,
      currency: 'usd',
      metadata: { productId, userId }
    });

    // 3. Document a structural ledger trail using standard 'pending' status rules
    const orderQuery = `
      INSERT INTO orders (user_id, stripe_intent_id, total_amount, status)
      VALUES ($1, $2, $3, 'pending') RETURNING order_id
    `;
    const orderResult = await pool.query(orderQuery, [userId, paymentIntent.id, targetProduct.price]);
    const generatedOrderId = orderResult.rows[0].order_id;

    // 4. Map item parameters to the order mapping table layer
    await pool.query(
      'INSERT INTO order_items (order_id, product_id, price_at_sale) VALUES ($1, $2, $3)',
      [generatedOrderId, productId, targetProduct.price]
    );

    return res.status(200).json({
      clientSecret: paymentIntent.client_secret,
      orderId: generatedOrderId
    });

  } catch (err) {
    console.error('E-Commerce Intent Generation Protocol Failure:', err);
    return res.status(500).json({ error: 'Internal runtime failure spinning up checkout transaction elements.' });
  }
};

/**
 * Phase 2: Asynchronous Stripe Webhook Payload Integrity Processor
 */
export const handleStripeWebhook = async (req, res) => {
  const customSignatureHeader = req.headers['stripe-signature'];
  let generatedWebhookEvent;

  try {
    // Construct and verify the data payload cryptographic signature safely using the row body buffer
    generatedWebhookEvent = stripe.webhooks.constructEvent(
      req.body,
      customSignatureHeader,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error(`❌ Cryptographic Signature Check Failed: ${err.message}`);
    return res.status(400).send(`Webhook Signature Authentication Refused: ${err.message}`);
  }

  // Parse transaction validation flags
  if (generatedWebhookEvent.type === 'payment_intent.succeeded') {
    const paymentSessionData = generatedWebhookEvent.data.object;

    try {
      // Advance order parameters status rules to completed state maps
      await pool.query(
        "UPDATE orders SET status = 'completed', updated_at = CURRENT_TIMESTAMP WHERE stripe_intent_id = $1",
        [paymentSessionData.id]
      );
      console.log(`✅ Order mapped to Stripe Intent ${paymentSessionData.id} advanced to completed state safely.`);
    } catch (dbErr) {
      console.error('Critical Database Synch Failure processing verification hook metrics:', dbErr);
      return res.status(500).json({ error: 'Asynchronous internal storage logging degraded.' });
    }
  }

  return res.status(200).json({ received: true });
};

/**
 * Phase 3: Cryptographic Single-Use Asset Fulfillment Driver
 */
export const downloadSourceCodeAsset = async (req, res) => {
  const { orderId, productId, userId } = req.params; // In production apps, extract userId safely out of verified JWT headers

  try {
    // 1. Structural lookup verification inside Supabase Postgres tracking ledger
    const orderCheck = await pool.query(
      `SELECT o.status FROM orders o
       INNER JOIN order_items oi ON o.order_id = oi.order_id
       WHERE o.order_id = $1 AND o.user_id = $2 AND oi.product_id = $3 AND o.status = 'completed'`,
      [orderId, userId, productId]
    );

    if (orderCheck.rows.length === 0) {
      return res.status(403).json({ error: 'Access Denied: Verifiable digital purchase record missing.' });
    }

    // 2. Extract internal private storage bucket key allocations
    const productCheck = await pool.query(
      'SELECT supabase_storage_key, title FROM products WHERE product_id = $1',
      [productId]
    );
    const targetProduct = productCheck.rows[0];

    // 3. Command Supabase Storage engine to mint a highly-restricted, 10-minute expiring pre-signed download token (600 seconds)
    const { data, error } = await supabaseAdmin.storage
      .from('protected-codebases')
      .createSignedUrl(targetProduct.supabase_storage_key, 600, {
        download: `${targetProduct.title.replace(/\s+/g, '_')}_source.zip`
      });

    if (error || !data) {
      throw new Error(error?.message || 'Failed to generate secure storage file signature.');
    }

    // 4. Return the short-lived asset URL to the client interface layout wrapper
    return res.status(200).json({ 
      downloadUrl: data.signedUrl, 
      instructions: 'Cryptographic download hook signature expires in exactly 10 minutes.' 
    });

  } catch (err) {
    console.error('Critical Asset Delivery Protocol Failure:', err);
    return res.status(500).json({ error: 'Internal execution failure processing digital fulfillment asset.' });
  }
};
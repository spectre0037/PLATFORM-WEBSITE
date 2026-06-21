import nodemailer from 'nodemailer';
import { pool } from '../config/db.js';

export const handleInquiryProcessingNode = async (req, res) => {
  const { 
    fullName, 
    email, 
    company, 
    serviceCategory, 
    budgetRange, 
    timeline, 
    projectDescription 
  } = req.body;

  // Strict validation rules inside runtime execution layer
  if (!fullName || !email || !serviceCategory || !projectDescription) {
    return res.status(400).json({ error: 'Required information processing values missing.' });
  }

  try {
    // 1. Persist inbound data sequence straight into Supabase PostgreSQL
    const insertionQueryString = `
      INSERT INTO inquiries (full_name, email, company, service_category, budget_range, timeline, project_description)
      VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING inquiry_id
    `;
    
    const dbResult = await pool.query(insertionQueryString, [
      fullName, 
      email, 
      company || null, 
      serviceCategory, 
      budgetRange || null, 
      timeline || null, 
      projectDescription
    ]);

    const generatedInquiryId = dbResult.rows[0].inquiry_id;

    // 2. Initialize Nodemailer transport mapped to remote SMTP parameters
    const mailTransportRelay = nodemailer.createTransport({
      host: process.env.SMTP_RELAY_SERVER,
      port: parseInt(process.env.SMTP_RELAY_PORT || '587'),
      secure: false, // Explicit TLS protocol enforcement parameters
      auth: {
        user: process.env.SMTP_RELAY_USERNAME,
        pass: process.env.SMTP_RELAY_PASSWORD
      }
    });

    // 3. Construct a clear, readable HTML payload layout for operations staff
    const structuralMailBody = `
      <div style="font-family: sans-serif; line-height: 1.6; max-width: 600px; color: #333;">
        <h3 style="color: #111; border-bottom: 2px solid #000; padding-bottom: 8px;">
          New Multi-Step Enterprise Lead Ingested
        </h3>
        <p><strong>System Inquiry ID:</strong> ${generatedInquiryId}</p>
        <p><strong>Client Identity:</strong> ${fullName} (${email})</p>
        <p><strong>Corporate Entity:</strong> ${company || 'Independent Entity'}</p>
        <p><strong>Target Enterprise Stream:</strong> ${serviceCategory.toUpperCase()}</p>
        <p><strong>Stated Budget Parameters:</strong> ${budgetRange || 'Not Provided'} | <strong>Desired Timeline Vector:</strong> ${timeline || 'Not Provided'}</p>
        <br />
        <strong>Project Description Breakdown:</strong>
        <p style="background-color: #f9f9f9; padding: 14px; border-left: 4px solid #000; font-size: 14px; white-space: pre-wrap;">${projectDescription}</p>
      </div>
    `;

    // 4. Dispatch transactional alert out to internal operations inbox
    await mailTransportRelay.sendMail({
      from: process.env.SYSTEM_SENDER_EMAIL,
      to: process.env.AGENCY_MANAGEMENT_INBOX,
      subject: `[LEAD ALIGNED] ${serviceCategory.toUpperCase()} - ${fullName}`,
      html: structuralMailBody
    });

    // 5. Respond with data serialization payload receipt
    return res.status(201).json({ 
      success: true, 
      trackingId: generatedInquiryId,
      message: 'Lead ingested and operation tracking queues synchronized.'
    });

  } catch (err) {
    console.error('Critical Failure Processing Inbound Client Lead Submission Event:', err);
    return res.status(500).json({ error: 'Internal execution failure processing ingestion mechanisms.' });
  }
};
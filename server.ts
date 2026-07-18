/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

// Load environment variables
dotenv.config();

// Ensure express runs smoothly
async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body Parser for API requests
  app.use(express.json());

  // Initialize Gemini SDK with telemetry User-Agent
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // ==========================================
  // 1. API ROUTES (Must go BEFORE Vite middlewares)
  // ==========================================

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Website Audit AI Endpoint
  app.post('/api/audit', async (req, res) => {
    const { url, email, businessType } = req.body;

    if (!url || !email) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters: url and email are required.',
      });
    }

    console.log(`[AI AUDIT] Starting audit for URL: ${url} (Email: ${email}, Sector: ${businessType})`);

    try {
      // Craft a precise prompt ensuring the model outputs styling that matches our custom React markdown renderer
      const promptText = `
Perform a high-level digital audit and optimization report for the website: "${url}".
The client runs a business in the sector: "${businessType}".

You must provide a highly professional, realistic, and deeply valuable technical analysis. Make it look like a customized senior developer report.

Your output MUST be in beautiful Markdown using EXACTLY the following style tags:
- Use "# My Heading Title" for the primary overall section title (rendered as a glowing gradient header). Use ONLY ONE of these at the very top.
- Use "## Subheading Title" for major diagnostic category headers (rendered as a solid cyan subheader with a bottom border).
- Use "### Point Title" for sub-points and tactical checklist cards (rendered as a purple highlight with a sparkle).
- Use standard "- **Bold Text**: description text" or "* **Bold Text**" for bulleted listings.
- Use "1. **Numbered Item**: details" for sequential action lists.
- Use "> Quote content" for major executive warnings, highlighting critical failure alerts.

Do NOT output plain HTML. Only use the listed markdown conventions.

STRUCTURE YOUR REPORT INTO THESE EXACT CATEGORIES:
1. # DIGITAL AUDIT & HORIZON BLUEPRINT: ${url}
2. ## SEO & Search Visibility Index
   - Evaluate standard schema layouts, sitemaps, indexing risks, and meta description values.
3. ## Speed Performance & Core Web Vitals
   - Discuss pre-rendering static HTML vs. heavy JavaScript execution. Evaluate loading on weak 3G/4G networks common in regional and rural zones.
4. ## UI/UX Aesthetics & Conversion Funnels
   - Check touch targets, layout responsiveness, contrast readability, visual hierarchy, and CTA placement density.
5. ## AI & Automation Opportunities
   - Suggest 2-3 specific automation paths (e.g., custom WhatsApp checkouts, scheduling bots, content generation, CRM integrations) tailored for this business type: ${businessType}.
6. ## Tactical Checklist Roadmap
   - Provide a numbered step-by-step priority list.

Make the output feel authoritative, technically precise, and actionable. Avoid flowery generic greetings. Start directly with the main title.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: promptText,
        config: {
          systemInstruction: 'You are a veteran principal full-stack web engineer, SEO strategist, and conversion rate optimization expert at Nobodigonto AI Agency.',
          temperature: 0.7,
        },
      });

      const reportMarkdown = response.text;

      if (!reportMarkdown) {
        throw new Error('Gemini model did not return any text content.');
      }

      console.log(`[AI AUDIT] Successfully completed audit for ${url}`);
      return res.json({
        success: true,
        report: reportMarkdown,
      });

    } catch (err: any) {
      console.error('[AI AUDIT] Error calling Gemini:', err);
      return res.status(500).json({
        success: false,
        error: `Failed to complete the AI analysis: ${err?.message || 'Server-side processing issue.'}`,
      });
    }
  });

  // Lead Generation and Magnet Download
  app.post('/api/lead', (req, res) => {
    const { email, type } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: 'Email parameter is required.' });
    }
    console.log(`[LEAD ACQUISITION] Email registered: ${email} | Trigger Source: ${type || 'exit_intent'}`);
    return res.json({ success: true, message: 'Lead recorded successfully.' });
  });

  // Contact Intake Form
  app.post('/api/contact', (req, res) => {
    const { name, email, phone, businessType, message } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ success: false, error: 'Missing required contact inputs.' });
    }
    console.log(`[CONTACT INTAKE] Received from ${name} (${email}):`);
    console.log(`- Phone: ${phone}`);
    console.log(`- Business: ${businessType}`);
    console.log(`- Message: ${message}`);
    return res.json({ success: true, message: 'Message logged in secure buffer.' });
  });

  // Newsletter Subscription
  app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: 'Email input is required.' });
    }
    console.log(`[NEWSLETTER SUBSCRIBE] Email queued: ${email}`);
    return res.json({ success: true, message: 'Successfully subscribed.' });
  });

  // ==========================================
  // 2. VITE DEV MIDDLEWARE OR PRODUCTION ASSETS
  // ==========================================

  if (process.env.NODE_ENV !== 'production') {
    console.log('[SERVER] Booting in DEVELOPMENT mode. Mounting Vite Dev middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('[SERVER] Booting in PRODUCTION mode. Serving static built assets...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Bind server to port 3000 and 0.0.0.0
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SERVER] Full-stack Nobodigonto running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('[FATAL SERVER ERROR]', error);
});

import express from 'express';
import cors from 'cors';
import { z } from 'zod';

const app = express();
const port = Number(process.env.PORT) || 3001;
const allowedOrigin = process.env.ALLOWED_ORIGIN || 'http://localhost:5173';
const webhookUrl = process.env.CONTACT_WEBHOOK_URL || '';

// Lightweight in-memory rate limiter (5 requests per 15 minutes per IP)
const rateMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

const contactPayloadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  subject: z.string().trim().min(3).max(140),
  message: z.string().trim().min(10).max(2500),
  website: z.string().max(0).optional().or(z.literal('')),
});

app.disable('x-powered-by');
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, webhookConfigured: Boolean(webhookUrl) });
});

app.post('/api/contact', async (req, res) => {
  const clientIp = req.ip || 'unknown';
  const now = Date.now();
  const entry = rateMap.get(clientIp);

  if (entry && now < entry.resetAt) {
    if (entry.count >= MAX_REQUESTS) {
      res.status(429).json({ error: 'Too many requests. Please try again later.' });
      return;
    }
    entry.count += 1;
  } else {
    rateMap.set(clientIp, { count: 1, resetAt: now + WINDOW_MS });
  }

  const parsed = contactPayloadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Validation failed. Check all fields and try again.' });
    return;
  }

  // Honeypot check
  if (parsed.data.website && parsed.data.website.length > 0) {
    res.status(400).json({ error: 'Invalid submission.' });
    return;
  }

  if (!webhookUrl) {
    res.status(503).json({
      error: 'CONTACT_WEBHOOK_URL is not configured on the server yet.',
    });
    return;
  }

  try {
    const forwardRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
      }),
    });

    if (!forwardRes.ok) {
      throw new Error(`Upstream webhook failed (${forwardRes.status})`);
    }

    res.status(200).json({ message: 'Message delivered successfully!' });
  } catch {
    res.status(502).json({ error: 'Failed to forward message to upstream mail service.' });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Contact API listening on http://0.0.0.0:${port}`);
});

import express from 'express';
import cors from 'cors';
import { z } from 'zod';

const app = express();
const port = Number(process.env.PORT) || 3001;
const allowedOrigin = process.env.ALLOWED_ORIGIN || 'http://localhost:5173';
const webhookUrl = process.env.CONTACT_WEBHOOK_URL || '';

// Lightweight bounded in-memory rate limiter (5 requests per 15 minutes per IP)
const rateMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_RATE_MAP_SIZE = 5000;

function isValidHttpsWebhook(rawUrl: string): boolean {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    // Block loopback and link-local metadata endpoints to prevent SSRF
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('169.254.') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const contactPayloadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  subject: z.string().trim().min(3).max(140),
  message: z.string().trim().min(10).max(2500),
  website: z.string().max(0).optional().or(z.literal('')),
});

app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-store');
  next();
});
app.use(cors({ origin: allowedOrigin, methods: ['GET', 'POST'] }));
app.use(express.json({ limit: '16kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, webhookConfigured: isValidHttpsWebhook(webhookUrl) });
});

app.post('/api/contact', async (req, res) => {
  const clientIp = req.ip || 'unknown';
  const now = Date.now();

  if (rateMap.size >= MAX_RATE_MAP_SIZE) {
    for (const [key, val] of rateMap.entries()) {
      if (now >= val.resetAt) rateMap.delete(key);
    }
    if (rateMap.size >= MAX_RATE_MAP_SIZE) {
      rateMap.clear();
    }
  }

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

  if (parsed.data.website && parsed.data.website.length > 0) {
    res.status(400).json({ error: 'Invalid submission.' });
    return;
  }

  if (!isValidHttpsWebhook(webhookUrl)) {
    res.status(503).json({
      error: 'A valid HTTPS CONTACT_WEBHOOK_URL is not configured on the server yet.',
    });
    return;
  }

  try {
    const forwardRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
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

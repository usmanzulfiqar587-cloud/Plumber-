import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import {
  BUSINESS_INFO,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_SAMPLE_REVIEWS,
  type EnquiryRecord,
  type ProjectGalleryItem,
  type ReviewItem,
} from './src/data/business.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const CONTENT_FILE = path.join(DATA_DIR, 'content.json');

interface ContentStore {
  gallery: ProjectGalleryItem[];
  reviews: ReviewItem[];
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function atomicWriteJson(filePath: string, data: unknown): void {
  ensureDataDir();
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, filePath);
}

function readEnquiries(): EnquiryRecord[] {
  ensureDataDir();
  if (!fs.existsSync(ENQUIRIES_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readContent(): ContentStore {
  ensureDataDir();
  if (!fs.existsSync(CONTENT_FILE)) {
    const initial: ContentStore = {
      gallery: DEFAULT_GALLERY_ITEMS,
      reviews: DEFAULT_SAMPLE_REVIEWS,
    };
    atomicWriteJson(CONTENT_FILE, initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(CONTENT_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<ContentStore>;
    return {
      gallery:
        Array.isArray(parsed.gallery) && parsed.gallery.length > 0
          ? parsed.gallery
          : DEFAULT_GALLERY_ITEMS,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : DEFAULT_SAMPLE_REVIEWS,
    };
  } catch {
    return {
      gallery: DEFAULT_GALLERY_ITEMS,
      reviews: DEFAULT_SAMPLE_REVIEWS,
    };
  }
}

function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function isValidImageUrl(url: string): boolean {
  if (!url || url.length > 3_500_000) return false;
  if (url.startsWith('/src/assets/')) return true;
  if (url.startsWith('https://')) {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }
  // Safe raster data URIs only (explicitly disallow SVG XML data URIs)
  return /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(url);
}

function checkOwnerAuth(req: Request): { allowed: boolean; keyConfigured: boolean } {
  const configuredKey = process.env.OWNER_ACCESS_KEY?.trim();
  if (!configuredKey) {
    return { allowed: true, keyConfigured: false };
  }
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return { allowed: false, keyConfigured: true };
  }
  const expectedBuf = Buffer.from(configuredKey, 'utf-8');
  const providedBuf = Buffer.from(token, 'utf-8');
  if (expectedBuf.length !== providedBuf.length) {
    return { allowed: false, keyConfigured: true };
  }
  return {
    allowed: crypto.timingSafeEqual(expectedBuf, providedBuf),
    keyConfigured: true,
  };
}

async function sendResendEmail(enquiry: EnquiryRecord): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'onboarding@resend.dev';
  const toEmail = process.env.BUSINESS_INBOX_EMAIL?.trim() || BUSINESS_INFO.email;

  const textBody = [
    `New Plumbing Enquiry — ${BUSINESS_INFO.companyName}`,
    `Reference: ${enquiry.id}`,
    `Submitted: ${enquiry.createdAt}`,
    ``,
    `Customer Name: ${enquiry.name}`,
    `Mobile Number: ${enquiry.phone}`,
    `City: ${enquiry.city}`,
    `Required Service: ${enquiry.service}`,
    ``,
    `Problem Description:`,
    enquiry.description,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New Enquiry [${enquiry.id}] – ${enquiry.service} (${enquiry.city})`,
        text: textBody,
      }),
    });
    return response.ok;
  } catch (err) {
    console.error('Failed to deliver enquiry email via Resend:', err);
    return false;
  }
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
      ownerAuthConfigured: Boolean(process.env.OWNER_ACCESS_KEY?.trim()),
    });
  });

  app.get('/api/content', (_req: Request, res: Response) => {
    const content = readContent();
    res.json({
      ok: true,
      gallery: content.gallery,
      reviews: content.reviews,
      ownerAuthConfigured: Boolean(process.env.OWNER_ACCESS_KEY?.trim()),
    });
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const name = sanitizeText(req.body?.name, 100);
    const phone = sanitizeText(req.body?.phone, 24);
    const city = sanitizeText(req.body?.city, 80);
    const service = sanitizeText(req.body?.service, 100);
    const description = sanitizeText(req.body?.description, 1500);

    const errors: Record<string, string> = {};
    if (name.length < 2) {
      errors.name = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/[\s\-+()]/g, '');
    if (!/^[0-9]{7,15}$/.test(digitsOnly)) {
      errors.phone = 'Please enter a valid mobile number (e.g. 03091836174).';
    }
    if (city.length < 2) {
      errors.city = 'Please enter your city or town.';
    }
    if (service.length < 2) {
      errors.service = 'Please select the required plumbing service.';
    }
    if (description.length < 10) {
      errors.description = 'Please provide a brief description (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({ ok: false, error: 'Validation failed', fieldErrors: errors });
      return;
    }

    const year = new Date().getFullYear();
    const randomSuffix = crypto.randomInt(1000, 9999);
    const record: EnquiryRecord = {
      id: `TFP-${year}-${randomSuffix}`,
      name,
      phone,
      city,
      service,
      description,
      createdAt: new Date().toISOString(),
      emailSent: false,
    };

    const emailConfigured = Boolean(process.env.RESEND_API_KEY?.trim());
    if (emailConfigured) {
      record.emailSent = await sendResendEmail(record);
    }

    try {
      const existing = readEnquiries();
      existing.unshift(record);
      atomicWriteJson(ENQUIRIES_FILE, existing.slice(0, 500));
    } catch (err) {
      console.error('Failed to persist enquiry:', err);
      res.status(500).json({
        ok: false,
        error:
          'Unable to save your enquiry right now. Please call 03091836174 or send your message via WhatsApp.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      id: record.id,
      createdAt: record.createdAt,
      emailConfigured,
      emailSent: record.emailSent,
    });
  });

  app.get('/api/enquiries', (req: Request, res: Response) => {
    const { allowed, keyConfigured } = checkOwnerAuth(req);
    const list = readEnquiries();

    if (!keyConfigured) {
      res.json({
        ok: true,
        requiresKeySetup: true,
        count: list.length,
        enquiries: [],
      });
      return;
    }

    if (!allowed) {
      res.status(401).json({ ok: false, error: 'Invalid or missing owner access key.' });
      return;
    }

    res.json({
      ok: true,
      requiresKeySetup: false,
      count: list.length,
      enquiries: list,
    });
  });

  app.put('/api/gallery/:id', (req: Request, res: Response) => {
    const { allowed, keyConfigured } = checkOwnerAuth(req);
    if (keyConfigured && !allowed) {
      res.status(401).json({ ok: false, error: 'Owner access key required to update photos.' });
      return;
    }

    const itemId = sanitizeText(req.params.id, 64);
    const content = readContent();
    const index = content.gallery.findIndex((item) => item.id === itemId);
    if (index === -1) {
      res.status(404).json({ ok: false, error: 'Gallery item not found.' });
      return;
    }

    const title = sanitizeText(req.body?.title, 120);
    const locationLabel = sanitizeText(req.body?.locationLabel, 80);
    const description = sanitizeText(req.body?.description, 320);
    const imageUrl = typeof req.body?.imageUrl === 'string' ? req.body.imageUrl.trim() : '';

    if (imageUrl && !isValidImageUrl(imageUrl)) {
      res.status(400).json({
        ok: false,
        error: 'Please provide a valid HTTPS image URL or upload a JPG, PNG, or WebP file.',
      });
      return;
    }

    const existing = content.gallery[index];
    content.gallery[index] = {
      ...existing,
      title: title || existing.title,
      locationLabel: locationLabel || 'Owner Project Photo',
      description: description || existing.description,
      imageUrl: imageUrl || existing.imageUrl,
      imageAlt: title || existing.imageAlt,
      isIllustrative: imageUrl ? false : existing.isIllustrative,
    };

    try {
      atomicWriteJson(CONTENT_FILE, content);
      res.json({ ok: true, item: content.gallery[index], gallery: content.gallery });
    } catch (err) {
      console.error('Failed to save gallery update:', err);
      res.status(500).json({ ok: false, error: 'Failed to save gallery update.' });
    }
  });

  app.post('/api/reviews', (req: Request, res: Response) => {
    const { allowed, keyConfigured } = checkOwnerAuth(req);
    if (keyConfigured && !allowed) {
      res.status(401).json({ ok: false, error: 'Owner access key required to add reviews.' });
      return;
    }

    const authorName = sanitizeText(req.body?.authorName, 80);
    const roleOrCity = sanitizeText(req.body?.roleOrCity, 100);
    const serviceUsed = sanitizeText(req.body?.serviceUsed, 80);
    const comment = sanitizeText(req.body?.comment, 600);
    const rawRating = Number(req.body?.rating);
    const rating = Number.isFinite(rawRating) ? Math.min(5, Math.max(1, Math.round(rawRating))) : 5;

    if (authorName.length < 2 || comment.length < 10) {
      res.status(400).json({
        ok: false,
        error: 'Please include the customer name and a review of at least 10 characters.',
      });
      return;
    }

    const newReview: ReviewItem = {
      id: `rev-${Date.now()}-${crypto.randomInt(100, 999)}`,
      authorName,
      roleOrCity: roleOrCity || 'Verified Customer',
      serviceUsed: serviceUsed || 'Plumbing Services',
      comment,
      rating,
      dateLabel: new Date().toLocaleDateString('en-PK', {
        month: 'short',
        year: 'numeric',
      }),
      isSample: false,
    };

    const content = readContent();
    content.reviews.unshift(newReview);

    try {
      atomicWriteJson(CONTENT_FILE, content);
      res.status(201).json({ ok: true, review: newReview, reviews: content.reviews });
    } catch (err) {
      console.error('Failed to save review:', err);
      res.status(500).json({ ok: false, error: 'Failed to save customer review.' });
    }
  });

  app.delete('/api/reviews/:id', (req: Request, res: Response) => {
    const { allowed, keyConfigured } = checkOwnerAuth(req);
    if (keyConfigured && !allowed) {
      res.status(401).json({ ok: false, error: 'Owner access key required to delete reviews.' });
      return;
    }

    const reviewId = sanitizeText(req.params.id, 64);
    const content = readContent();
    const nextReviews = content.reviews.filter((item) => item.id !== reviewId);
    if (nextReviews.length === content.reviews.length) {
      res.status(404).json({ ok: false, error: 'Review not found.' });
      return;
    }

    content.reviews = nextReviews;
    try {
      atomicWriteJson(CONTENT_FILE, content);
      res.json({ ok: true, reviews: content.reviews });
    } catch (err) {
      console.error('Failed to delete review:', err);
      res.status(500).json({ ok: false, error: 'Failed to delete review.' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response, next: NextFunction) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        next();
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`TRUST FLOW PLUMBER server running at http://localhost:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});

import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'studio-db.json');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readStoredDb(): Record<string, unknown> | null {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(raw) as Record<string, unknown>;
    }
  } catch (err) {
    console.error('Failed to read studio database:', err);
  }
  return null;
}

function writeStoredDb(data: Record<string, unknown>): void {
  ensureDataDir();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '15mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Fetch saved studio CMS state
  app.get('/api/studio', (_req, res) => {
    const data = readStoredDb();
    if (!data) {
      return res.json({ data: null });
    }
    return res.json({ data });
  });

  // Save full studio CMS state
  app.post('/api/studio', (req, res) => {
    const payload = req.body as Record<string, unknown>;
    if (!payload || typeof payload !== 'object' || !payload.site || !payload.theme) {
      return res.status(400).json({ error: 'Invalid studio state payload.' });
    }
    const nextState = {
      ...payload,
      updatedAt: new Date().toISOString(),
    };
    writeStoredDb(nextState);
    return res.json({ ok: true, data: nextState });
  });

  // Reset stored state back to defaults
  app.delete('/api/studio', (_req, res) => {
    try {
      if (fs.existsSync(DB_FILE)) {
        fs.unlinkSync(DB_FILE);
      }
      return res.json({ ok: true });
    } catch (err) {
      console.error('Failed to reset studio db:', err);
      return res.status(500).json({ error: 'Failed to reset studio database.' });
    }
  });

  // Submit a new project inquiry from the public contact form
  app.post('/api/inquiries', (req, res) => {
    const body = req.body as {
      name?: string;
      email?: string;
      company?: string;
      serviceType?: string;
      budget?: string;
      message?: string;
    };

    if (!body?.name?.trim() || !body?.email?.trim() || !body?.message?.trim()) {
      return res.status(400).json({ error: 'Name, email, and project details are required.' });
    }

    const inquiry = {
      id: `inq-${Date.now()}`,
      name: body.name.trim(),
      email: body.email.trim(),
      company: (body.company || '').trim(),
      serviceType: (body.serviceType || 'Logo & Web Design').trim(),
      budget: (body.budget || 'Flexible').trim(),
      message: body.message.trim(),
      createdAt: new Date().toISOString(),
      status: 'new',
    };

    const existing = readStoredDb();
    if (existing && Array.isArray(existing.inquiries)) {
      const updated = {
        ...existing,
        inquiries: [inquiry, ...existing.inquiries],
        updatedAt: new Date().toISOString(),
      };
      writeStoredDb(updated);
    }

    return res.status(201).json({ ok: true, inquiry });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ding Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});

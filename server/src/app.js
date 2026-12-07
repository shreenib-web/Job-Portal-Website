import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

// The existing HTML/CSS/JS frontend lives in the repo root, two levels up
const FRONTEND_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// Only top-level .html/.css/.js files are served, so server/ and .env are never exposed
const FRONTEND_FILE = /^\/[\w-]+\.(html|css|js)$/;

export function createApp() {
  const app = express();

  const extraOrigins = (process.env.CLIENT_URL || '').split(',').map((s) => s.trim()).filter(Boolean);
  app.use(cors({ origin: extraOrigins }));
  app.use(express.json({ limit: '10kb' }));

  app.get('/api/health', (req, res) => res.json({ success: true, status: 'ok' }));
  app.use('/api/auth', authRoutes);
  app.use('/api', notFound);

  app.get('/', (req, res) => res.sendFile(path.join(FRONTEND_DIR, 'index.html')));
  app.get(FRONTEND_FILE, (req, res, next) =>
    res.sendFile(path.join(FRONTEND_DIR, req.path), (err) => err && next())
  );

  app.use(notFound);
  app.use(errorHandler);
  return app;
}

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Express, type Request, type Response } from 'express';
import { addFeel, isMood, listFeels } from './store.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp(): Express {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', uptime: process.uptime() });
  });

  app.get('/api/feels', (_req: Request, res: Response) => {
    res.json({ feels: listFeels() });
  });

  app.post('/api/feels', (req: Request, res: Response) => {
    const { mood, note } = req.body ?? {};

    if (!isMood(mood)) {
      res.status(400).json({ error: 'Invalid or missing "mood".' });
      return;
    }
    if (typeof note !== 'string' || note.trim().length === 0) {
      res.status(400).json({ error: '"note" must be a non-empty string.' });
      return;
    }
    if (note.length > 280) {
      res.status(400).json({ error: '"note" must be 280 characters or fewer.' });
      return;
    }

    const feel = addFeel({ mood, note });
    res.status(201).json({ feel });
  });

  // In production, serve the built client and let the SPA handle routing.
  if (process.env.NODE_ENV === 'production') {
    const clientDir = path.resolve(__dirname, '../dist/client');
    app.use(express.static(clientDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(clientDir, 'index.html'));
    });
  }

  return app;
}

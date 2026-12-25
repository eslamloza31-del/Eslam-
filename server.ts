import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { validatePortfolioUpdate } from './src/lib/portfolioSchema.ts';
import {
  createSessionToken,
  extractBearerToken,
  getAuthConfigStatus,
  isValidSessionToken,
  readPortfolio,
  revokeSessionToken,
  savePortfolio,
  setupAdminPassword,
  verifyAdminPassword,
} from './server/store.ts';

const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';
const IS_PROD = process.env.NODE_ENV === 'production';

// Lightweight per-IP rate limiting for authentication attempts
const AUTH_WINDOW_MS = 15 * 60 * 1000;
const AUTH_MAX_ATTEMPTS = 15;
const authAttempts = new Map<string, { count: number; resetAt: number }>();

function checkAuthRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = authAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    authAttempts.set(ip, { count: 1, resetAt: now + AUTH_WINDOW_MS });
    return true;
  }
  if (entry.count >= AUTH_MAX_ATTEMPTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress ?? 'unknown';
}

function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req.headers.authorization);
  if (!isValidSessionToken(token)) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  next();
}

async function start(): Promise<void> {
  // Ensure persisted database file is initialized and seeded on startup
  readPortfolio();

  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '256kb' }));

  // Health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    const portfolio = readPortfolio();
    res.json({
      ok: true,
      storage: 'server-json',
      updatedAt: portfolio.updatedAt,
    });
  });

  // Public read endpoint serving persisted portfolio data
  app.get('/api/portfolio', (_req: Request, res: Response) => {
    const portfolio = readPortfolio();
    res.setHeader('Cache-Control', 'no-store');
    res.json({ portfolio });
  });

  // Auth status endpoint (never exposes secrets or hashes)
  app.get('/api/auth/status', (req: Request, res: Response) => {
    const config = getAuthConfigStatus();
    const token = extractBearerToken(req.headers.authorization);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      configured: config.configured,
      usingEnvPasscode: config.usingEnvPasscode,
      authenticated: isValidSessionToken(token),
    });
  });

  // One-time first-run admin setup (locked once password or env secret exists)
  app.post('/api/auth/setup', (req: Request, res: Response) => {
    if (!checkAuthRateLimit(getClientIp(req))) {
      res.status(429).json({ error: 'Too many attempts. Please try again later.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const result = setupAdminPassword(password);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    const token = createSessionToken();
    res.status(201).json({ token, authenticated: true, configured: true });
  });

  // Admin login
  app.post('/api/auth/login', (req: Request, res: Response) => {
    if (!checkAuthRateLimit(getClientIp(req))) {
      res.status(429).json({ error: 'Too many attempts. Please try again later.' });
      return;
    }
    const status = getAuthConfigStatus();
    if (!status.configured) {
      res.status(400).json({ error: 'Admin password has not been set up yet.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!verifyAdminPassword(password)) {
      res.status(401).json({ error: 'Invalid password' });
      return;
    }
    const token = createSessionToken();
    res.json({ token, authenticated: true });
  });

  // Admin logout
  app.post('/api/auth/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req.headers.authorization);
    revokeSessionToken(token);
    res.json({ ok: true });
  });

  // Protected mutation route saving all portfolio data permanently on disk
  app.put('/api/portfolio', requireAuth, (req: Request, res: Response) => {
    const candidate = req.body?.portfolio ?? req.body;
    const validated = validatePortfolioUpdate(candidate);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }
    const saved = savePortfolio(validated.data);
    res.json({ portfolio: saved });
  });

  // 404 handler for unknown API routes
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Not found' });
  });

  if (IS_PROD) {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  } else {
    // Vite 8 injects /@vite/client in middleware mode even when hmr/ws are false,
    // which otherwise dials ws://<host>:24678 and throws an unhandled rejection behind proxies.
    const viteClientShim = `
const sheetsMap = new Map();
function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
function createHotContext() {
  const noop = () => {};
  return {
    data: {},
    accept: noop,
    acceptExports: noop,
    dispose: noop,
    prune: noop,
    invalidate: noop,
    on: noop,
    off: noop,
    send: noop,
  };
}
function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (search ? '&' + search.slice(1) : '') + (hash || '');
}
class ErrorOverlay extends (typeof HTMLElement !== 'undefined' ? HTMLElement : class {}) {}
export { ErrorOverlay, createHotContext, injectQuery, removeStyle, updateStyle };
`.trim();

    app.get('/@vite/client', (_req: Request, res: Response) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.send(viteClientShim);
    });

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  // Generic error handler without leaking stack traces
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Server error:', err instanceof Error ? err.message : 'Unknown error');
    if (res.headersSent) return;
    res.status(500).json({ error: 'Internal server error' });
  });

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : err);
  process.exit(1);
});

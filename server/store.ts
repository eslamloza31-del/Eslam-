import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  createDefaultPortfolioState,
  validatePortfolioUpdate,
  type PortfolioState,
} from '../src/lib/portfolioSchema.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const PORTFOLIO_FILE = path.resolve(DATA_DIR, 'portfolio.json');
const AUTH_FILE = path.resolve(DATA_DIR, 'auth.json');

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const sessions = new Map<string, number>();

interface StoredAdminHash {
  saltHex: string;
  hashHex: string;
  createdAt: string;
}

function assertInsideDataDir(targetPath: string): void {
  const resolved = path.resolve(targetPath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Refusing to access path outside data directory');
  }
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function writeJsonAtomic(filePath: string, payload: unknown): void {
  assertInsideDataDir(filePath);
  ensureDataDir();
  const tmpName = `${path.basename(filePath)}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  const tmpPath = path.resolve(DATA_DIR, tmpName);
  assertInsideDataDir(tmpPath);
  const content = JSON.stringify(payload, null, 2);
  fs.writeFileSync(tmpPath, content, { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmpPath, filePath);
}

export function readPortfolio(): PortfolioState {
  assertInsideDataDir(PORTFOLIO_FILE);
  ensureDataDir();

  if (!fs.existsSync(PORTFOLIO_FILE)) {
    const initial: PortfolioState = {
      ...createDefaultPortfolioState(),
      updatedAt: new Date().toISOString(),
    };
    writeJsonAtomic(PORTFOLIO_FILE, initial);
    return initial;
  }

  try {
    const raw = fs.readFileSync(PORTFOLIO_FILE, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    const validated = validatePortfolioUpdate(parsed);
    if (validated.ok) {
      // Preserve persisted updatedAt timestamp
      const storedUpdatedAt =
        typeof (parsed as Record<string, unknown>)?.updatedAt === 'string'
          ? ((parsed as Record<string, unknown>).updatedAt as string)
          : validated.data.updatedAt;
      return { ...validated.data, updatedAt: storedUpdatedAt };
    }
  } catch {
    // Fall back to default state without crashing server
  }

  const fallback: PortfolioState = {
    ...createDefaultPortfolioState(),
    updatedAt: new Date().toISOString(),
  };
  writeJsonAtomic(PORTFOLIO_FILE, fallback);
  return fallback;
}

export function savePortfolio(data: PortfolioState): PortfolioState {
  const next: PortfolioState = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  writeJsonAtomic(PORTFOLIO_FILE, next);
  return next;
}

function readStoredAdminHash(): StoredAdminHash | null {
  assertInsideDataDir(AUTH_FILE);
  if (!fs.existsSync(AUTH_FILE)) return null;
  try {
    const raw = fs.readFileSync(AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredAdminHash>;
    if (
      typeof parsed.saltHex === 'string' &&
      typeof parsed.hashHex === 'string' &&
      parsed.saltHex.length >= 16 &&
      parsed.hashHex.length >= 32
    ) {
      return {
        saltHex: parsed.saltHex,
        hashHex: parsed.hashHex,
        createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : new Date().toISOString(),
      };
    }
  } catch {
    return null;
  }
  return null;
}

function deriveScrypt(password: string, saltHex: string): Buffer {
  return crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), 64);
}

function sha256(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

export function getAuthConfigStatus(): { configured: boolean; usingEnvPasscode: boolean } {
  const envPasscode = process.env.ADMIN_PASSCODE?.trim() ?? '';
  if (envPasscode.length > 0) {
    return { configured: true, usingEnvPasscode: true };
  }
  return { configured: readStoredAdminHash() !== null, usingEnvPasscode: false };
}

export function setupAdminPassword(password: string): { ok: true } | { ok: false; error: string } {
  const status = getAuthConfigStatus();
  if (status.configured) {
    return { ok: false, error: 'Admin password is already configured' };
  }
  if (typeof password !== 'string' || password.length < 6 || password.length > 200) {
    return { ok: false, error: 'Password must be between 6 and 200 characters' };
  }
  const saltHex = crypto.randomBytes(16).toString('hex');
  const hashHex = deriveScrypt(password, saltHex).toString('hex');
  const record: StoredAdminHash = {
    saltHex,
    hashHex,
    createdAt: new Date().toISOString(),
  };
  writeJsonAtomic(AUTH_FILE, record);
  return { ok: true };
}

export function verifyAdminPassword(password: string): boolean {
  if (typeof password !== 'string' || password.length === 0 || password.length > 200) {
    return false;
  }
  const envPasscode = process.env.ADMIN_PASSCODE?.trim() ?? '';
  if (envPasscode.length > 0) {
    return crypto.timingSafeEqual(sha256(password), sha256(envPasscode));
  }
  const stored = readStoredAdminHash();
  if (!stored) return false;
  const derived = deriveScrypt(password, stored.saltHex);
  const expected = Buffer.from(stored.hashHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function createSessionToken(): string {
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, Date.now() + SESSION_TTL_MS);
  return token;
}

export function isValidSessionToken(token: string | null | undefined): boolean {
  if (!token || typeof token !== 'string') return false;
  const expiresAt = sessions.get(token);
  if (!expiresAt) return false;
  if (Date.now() > expiresAt) {
    sessions.delete(token);
    return false;
  }
  return true;
}

export function revokeSessionToken(token: string | null | undefined): void {
  if (token) sessions.delete(token);
}

export function extractBearerToken(headerValue: string | undefined): string | null {
  if (!headerValue || typeof headerValue !== 'string') return null;
  if (!headerValue.startsWith('Bearer ')) return null;
  const token = headerValue.slice('Bearer '.length).trim();
  return token.length > 0 ? token : null;
}

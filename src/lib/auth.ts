/**
 * Stateless auth helpers shared by proxy, API routes and tests.
 * Uses only Web Crypto so the same module runs in the Node.js and Edge runtimes.
 *
 * Cookies are HMAC-SHA256 signed session tokens (`payload.signature`), HttpOnly,
 * SameSite=Lax and Secure on HTTPS deployments. Passwords configured through env
 * vars can be PBKDF2-SHA256 hashes (`pbkdf2-sha256$<iterations>$<salt>$<hash>`)
 * generated with `npm run hash-password`, legacy `sha256:<hex>`, or plain text.
 */

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export const ADMIN_COOKIE = "omni_admin";
export const CLIENT_COOKIE = "omni_session";
export const ADMIN_TTL_SECONDS = 8 * 60 * 60;
export const CLIENT_TTL_SECONDS = 24 * 60 * 60;

const DEV_FALLBACK_SECRET = "omni-local-dev-secret-change-me";
const PBKDF2_PREFIX = "pbkdf2-sha256";
const PBKDF2_DEFAULT_ITERATIONS = 210_000;

export type SessionRole = "admin" | "client";

export type SessionUser = {
  sub: string;
  role: SessionRole;
  email: string;
  name: string;
  org?: string;
};

export type SessionPayload = SessionUser & {
  iat: number;
  exp: number;
};

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array | null {
  if (!value) return null;
  try {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (value.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}

/** Copies a Uint8Array into a plain ArrayBuffer for Web Crypto calls (TS 5.8 BufferSource typing). */
function asBufferSource(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  return copy.buffer;
}

function bytesEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

function stringsEqual(a: string, b: string): boolean {
  return bytesEqual(encoder.encode(a), encoder.encode(b));
}

/** Secret used to sign session cookies. Production requires AUTH_SECRET (fail closed otherwise). */
export function getAuthSecret(): string | null {
  const secret = process.env.AUTH_SECRET?.trim();
  if (secret) return secret;
  if (process.env.NODE_ENV !== "production") return DEV_FALLBACK_SECRET;
  return null;
}

let cachedKey: { secret: string; key: Promise<CryptoKey> } | null = null;

function getHmacKey(secret: string): Promise<CryptoKey> {
  if (!cachedKey || cachedKey.secret !== secret) {
    cachedKey = {
      secret,
      key: crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]),
    };
  }
  return cachedKey.key;
}

export async function createSessionToken(user: SessionUser, ttlSeconds: number): Promise<string | null> {
  const secret = getAuthSecret();
  if (!secret) return null;
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = { ...user, iat: now, exp: now + ttlSeconds };
  const body = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await getHmacKey(secret);
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(body));
  return `${body}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifySessionToken(token: string | undefined | null, expectedRole?: SessionRole): Promise<SessionPayload | null> {
  if (!token) return null;
  const secret = getAuthSecret();
  if (!secret) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, sigPart] = parts;
  if (!body || !sigPart) return null;
  const signature = fromBase64Url(sigPart);
  if (!signature) return null;

  let valid = false;
  try {
    const key = await getHmacKey(secret);
    valid = await crypto.subtle.verify("HMAC", key, asBufferSource(signature), encoder.encode(body));
  } catch {
    valid = false;
  }
  if (!valid) return null;

  const payloadBytes = fromBase64Url(body);
  if (!payloadBytes) return null;
  try {
    const payload = JSON.parse(decoder.decode(payloadBytes)) as SessionPayload;
    const now = Math.floor(Date.now() / 1000);
    if (!payload || typeof payload.email !== "string" || typeof payload.exp !== "number" || payload.exp <= now) return null;
    if (payload.role !== "admin" && payload.role !== "client") return null;
    if (expectedRole && payload.role !== expectedRole) return null;
    return payload;
  } catch {
    return null;
  }
}

async function derivePbkdf2(password: string, salt: Uint8Array, iterations: number, bits: number): Promise<Uint8Array> {
  const baseKey = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const derived = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: asBufferSource(salt), iterations, hash: "SHA-256" },
    baseKey,
    bits
  );
  return new Uint8Array(derived);
}

/** Hashes a password as `pbkdf2-sha256$<iterations>$<salt>$<hash>` (base64url, no padding). */
export async function hashPassword(password: string, iterations = PBKDF2_DEFAULT_ITERATIONS): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derivePbkdf2(password, salt, iterations, 256);
  return `${PBKDF2_PREFIX}$${iterations}$${toBase64Url(salt)}$${toBase64Url(hash)}`;
}

/** Verifies a password against PBKDF2-SHA256, legacy sha256:<hex>, or plain text. */
export async function verifyPassword(password: string, stored: string | undefined | null): Promise<boolean> {
  if (!password || !stored) return false;

  if (stored.startsWith(`${PBKDF2_PREFIX}$`)) {
    const parts = stored.split("$");
    if (parts.length !== 4) return false;
    const iterations = Number(parts[1]);
    const salt = fromBase64Url(parts[2]);
    const expected = fromBase64Url(parts[3]);
    if (!Number.isInteger(iterations) || iterations < 1000 || iterations > 2_000_000 || !salt || !expected) return false;
    try {
      const actual = await derivePbkdf2(password, salt, iterations, expected.length * 8);
      return bytesEqual(actual, expected);
    } catch {
      return false;
    }
  }

  if (stored.startsWith("sha256:")) {
    const expectedHex = stored.slice(7).trim().toLowerCase();
    if (!/^[0-9a-f]{64}$/.test(expectedHex)) return false;
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(password)));
    const actualHex = Array.from(digest)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return stringsEqual(actualHex, expectedHex);
  }

  // Plain-text fallback for local demos; prefer hash-password in deployments.
  return stringsEqual(password, stored);
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

type StoredCredential = {
  email: string;
  name: string;
  org?: string;
  password: string;
};

export type AdminConfig = {
  email: string;
  name: string;
  password: string;
};

export function getAdminConfig(): AdminConfig | null {
  const email = (process.env.ADMIN_EMAIL || process.env.ADMIN_USER || "").trim();
  const password = process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD || "";
  if (!email || !password) return null;
  return {
    email: normalizeEmail(email),
    name: (process.env.ADMIN_NAME || "Administrador OMNI").trim(),
    password,
  };
}

export function getConfiguredClients(): StoredCredential[] {
  const clients: StoredCredential[] = [];

  if (process.env.CLIENT_EMAIL) {
    const password = process.env.CLIENT_PASSWORD_HASH || process.env.CLIENT_PASSWORD || "";
    if (password) {
      clients.push({
        email: normalizeEmail(process.env.CLIENT_EMAIL),
        name: (process.env.CLIENT_NAME || "Cliente OMNI").trim(),
        org: (process.env.CLIENT_ORG || "").trim(),
        password,
      });
    }
  }

  if (process.env.CLIENT_USERS) {
    try {
      const parsed = JSON.parse(process.env.CLIENT_USERS);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (!item || typeof item !== "object") continue;
          const email = typeof item.email === "string" ? normalizeEmail(item.email) : "";
          const password =
            typeof item.passwordHash === "string" ? item.passwordHash : typeof item.password === "string" ? item.password : "";
          if (!email || !password || clients.some((c) => c.email === email)) continue;
          clients.push({
            email,
            name: typeof item.name === "string" && item.name.trim() ? item.name.trim() : "Cliente OMNI",
            org: typeof item.org === "string" ? item.org.trim() : "",
            password,
          });
        }
      }
    } catch {
      /* Malformed CLIENT_USERS is ignored; env example documents the JSON shape. */
    }
  }

  return clients;
}

export type RegisteredUser = {
  email: string;
  name: string;
  org: string;
  passwordHash: string;
  createdAt: string;
};

type AuthGlobals = typeof globalThis & {
  __omniDemoUsers?: Map<string, RegisteredUser>;
  __omniRateLimit?: Map<string, { count: number; resetAt: number }>;
};

function registeredUsers(): Map<string, RegisteredUser> {
  const g = globalThis as AuthGlobals;
  if (!g.__omniDemoUsers) g.__omniDemoUsers = new Map();
  return g.__omniDemoUsers;
}

export function emailExists(email: string): boolean {
  const normalized = normalizeEmail(email);
  return getConfiguredClients().some((c) => c.email === normalized) || registeredUsers().has(normalized);
}

const MAX_DEMO_USERS = 100;

/** Registers a demo client account in memory (single-process demo, not a database). */
export async function registerClientUser(input: { name: string; org?: string; email: string; password: string }): Promise<boolean> {
  const email = normalizeEmail(input.email);
  if (emailExists(email)) return false;
  const users = registeredUsers();
  if (users.size >= MAX_DEMO_USERS) {
    const oldest = users.keys().next().value;
    if (oldest) users.delete(oldest);
  }
  const passwordHash = await hashPassword(input.password);
  users.set(email, {
    email,
    name: input.name.trim(),
    org: (input.org || "").trim(),
    passwordHash,
    createdAt: new Date().toISOString(),
  });
  return true;
}

export async function authenticateAdmin(emailInput: string, password: string): Promise<SessionUser | null> {
  const admin = getAdminConfig();
  if (!admin) return null;
  const email = normalizeEmail(emailInput);
  // Always verify the password so response time does not reveal whether the email matched.
  const passOk = await verifyPassword(password, admin.password);
  const emailOk = stringsEqual(email, admin.email);
  if (!emailOk || !passOk) return null;
  return { sub: "admin", role: "admin", email: admin.email, name: admin.name };
}

export async function authenticateClient(emailInput: string, password: string): Promise<SessionUser | null> {
  const email = normalizeEmail(emailInput);
  const configured = getConfiguredClients().find((c) => c.email === email);
  const registered = registeredUsers().get(email);
  const stored = configured?.password ?? registered?.passwordHash;
  if (!stored) {
    // Burn comparable work for unknown accounts to avoid a timing oracle.
    await verifyPassword(password, `${PBKDF2_PREFIX}$210000$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`);
    return null;
  }
  const ok = await verifyPassword(password, stored);
  if (!ok) return null;
  if (configured) {
    return { sub: `client:${email}`, role: "client", email, name: configured.name, org: configured.org || "" };
  }
  if (registered) {
    return { sub: `client:${email}`, role: "client", email, name: registered.name, org: registered.org || "" };
  }
  return null;
}

/** Fixed-window in-memory rate limiter keyed by IP + action. */
export function checkRateLimit(key: string, limit = 10, windowMs = 5 * 60_000): { allowed: boolean; retryAfter: number } {
  const g = globalThis as AuthGlobals;
  if (!g.__omniRateLimit) g.__omniRateLimit = new Map();
  const store = g.__omniRateLimit;
  const now = Date.now();

  if (store.size > 5000) {
    for (const [k, v] of store) {
      if (v.resetAt <= now) store.delete(k);
    }
  }

  const entry = store.get(key);
  if (!entry || entry.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }
  entry.count += 1;
  if (entry.count > limit) {
    return { allowed: false, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfter: 0 };
}

export function resetRateLimit(key: string): void {
  const g = globalThis as AuthGlobals;
  g.__omniRateLimit?.delete(key);
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim() || "unknown";
  return request.headers.get("x-real-ip") || request.headers.get("cf-connecting-ip") || "local";
}

/** Blocks cross-site browser POSTs (CSRF). Non-browser clients without Origin/Sec-Fetch-Site pass. */
export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(",")[0].trim().toLowerCase();
  if (origin) {
    try {
      const originUrl = new URL(origin);
      return Boolean(host) && originUrl.host.toLowerCase() === host;
    } catch {
      return false;
    }
  }
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") return false;
  return true;
}

export function getCookieFromRequest(request: Request, name: string): string | undefined {
  const header = request.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const index = part.indexOf("=");
    if (index === -1) continue;
    if (part.slice(0, index).trim() === name) {
      try {
        return decodeURIComponent(part.slice(index + 1).trim());
      } catch {
        return part.slice(index + 1).trim();
      }
    }
  }
  return undefined;
}

export function isHttpsRequest(request: Request): boolean {
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0].trim() === "https";
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

export function sessionCookieOptions(request: Request, maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isHttpsRequest(request),
    path: "/",
    maxAge,
  };
}

export async function getAdminSession(request: Request): Promise<SessionPayload | null> {
  return verifySessionToken(getCookieFromRequest(request, ADMIN_COOKIE), "admin");
}

export async function getClientSession(request: Request): Promise<SessionPayload | null> {
  return verifySessionToken(getCookieFromRequest(request, CLIENT_COOKIE), "client");
}

/** Only allow internal admin redirects (prevents open redirect through ?next=). */
export function sanitizeAdminNext(next: string | null | undefined): string {
  if (!next || typeof next !== "string") return "/admin";
  if (!next.startsWith("/admin") || next.startsWith("//") || next.includes("\\")) return "/admin";
  return next;
}

import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  checkRateLimit,
  createSessionToken,
  getAdminConfig,
  getClientIp,
  getConfiguredClients,
  hashPassword,
  isHttpsRequest,
  isSameOriginRequest,
  resetRateLimit,
  sanitizeAdminNext,
  sessionCookieOptions,
  verifyPassword,
  verifySessionToken,
} from "./auth";

const adminUser = { sub: "admin", role: "admin" as const, email: "admin@omni.cu", name: "Admin" };

describe("auth passwords", () => {
  it("hashes and verifies PBKDF2-SHA256 hashes", async () => {
    const hash = await hashPassword("S3gura!2026", 120000);
    expect(hash).toMatch(/^pbkdf2-sha256\$120000\$[A-Za-z0-9_-]+\$[A-Za-z0-9_-]+$/);
    expect(await verifyPassword("S3gura!2026", hash)).toBe(true);
    expect(await verifyPassword("incorrecta", hash)).toBe(false);
    expect(await verifyPassword("S3gura!2026", "")).toBe(false);
    expect(await verifyPassword("S3gura!2026", "pbkdf2-sha256$500$abc$def")).toBe(false);
  });

  it("supports legacy sha256 and plain text fallbacks", async () => {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("clave-demo"));
    const hex = Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
    expect(await verifyPassword("clave-demo", `sha256:${hex}`)).toBe(true);
    expect(await verifyPassword("otra", `sha256:${hex}`)).toBe(false);
    expect(await verifyPassword("plana", "plana")).toBe(true);
    expect(await verifyPassword("plana", "distinta")).toBe(false);
  });
});

describe("session tokens", () => {
  beforeEach(() => {
    process.env.AUTH_SECRET = "test-secret-omni-qa-32-bytes-minimum";
  });
  afterEach(() => {
    delete process.env.AUTH_SECRET;
  });

  it("creates signed tokens that verify for the right role", async () => {
    const token = (await createSessionToken(adminUser, 60))!;
    expect(token).toMatch(/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/);
    const payload = await verifySessionToken(token, "admin");
    expect(payload?.email).toBe("admin@omni.cu");
    expect(payload?.role).toBe("admin");
    expect(await verifySessionToken(token, "client")).toBeNull();
    expect(await verifySessionToken(token)).not.toBeNull();

    const [body, signature] = token.split(".");
    const forgedBody = Buffer.from(JSON.stringify({ ...adminUser, exp: 9999999999 })).toString("base64url");
    expect(await verifySessionToken(`${forgedBody}.${signature}`, "admin")).toBeNull();
    expect(await verifySessionToken(`${body}.AAAA`, "admin")).toBeNull();
    expect(await verifySessionToken("garbage", "admin")).toBeNull();
    expect(await verifySessionToken(undefined, "admin")).toBeNull();
  });

  it("rejects expired tokens", async () => {
    const token = await createSessionToken(adminUser, -10);
    expect(await verifySessionToken(token, "admin")).toBeNull();
  });

  it("fails closed without AUTH_SECRET outside development mode", async () => {
    delete process.env.AUTH_SECRET;
    const previous = process.env.NODE_ENV;
    const env = process.env as Record<string, string | undefined>;
    env.NODE_ENV = "production";
    try {
      expect(await createSessionToken(adminUser, 60)).toBeNull();
    } finally {
      env.NODE_ENV = previous;
    }
  });
});

describe("credentials config", () => {
  const keys = [
    "ADMIN_EMAIL",
    "ADMIN_PASSWORD_HASH",
    "ADMIN_PASSWORD",
    "ADMIN_NAME",
    "CLIENT_EMAIL",
    "CLIENT_PASSWORD_HASH",
    "CLIENT_PASSWORD",
    "CLIENT_USERS",
  ];
  beforeEach(() => {
    for (const key of keys) delete process.env[key];
  });
  afterEach(() => {
    for (const key of keys) delete process.env[key];
  });

  it("requires admin email and password hash", () => {
    expect(getAdminConfig()).toBeNull();
    process.env.ADMIN_EMAIL = "Admin@OMNI.cu";
    process.env.ADMIN_PASSWORD_HASH = "hash";
    expect(getAdminConfig()).toEqual({ email: "admin@omni.cu", name: "Administrador OMNI", password: "hash" });
  });

  it("parses configured client lists and ignores malformed entries", () => {
    process.env.CLIENT_EMAIL = "uno@omni.cu";
    process.env.CLIENT_PASSWORD_HASH = "hash-uno";
    process.env.CLIENT_USERS = JSON.stringify([
      { email: "dos@omni.cu", name: "Dos", passwordHash: "hash-dos" },
      { email: "uno@omni.cu", password: "duplicado" },
      { email: "sin-clave@omni.cu" },
      "invalido",
    ]);
    const clients = getConfiguredClients();
    expect(clients.map((client) => client.email)).toEqual(["uno@omni.cu", "dos@omni.cu"]);
    expect(clients[1]?.password).toBe("hash-dos");
  });
});

describe("request guards", () => {
  const post = (headers: Record<string, string>) =>
    new Request("https://omni.cu/api/admin/login", { method: "POST", headers });

  it("rejects cross-site POSTs and accepts same-origin ones", () => {
    expect(isSameOriginRequest(post({ origin: "https://omni.cu", host: "omni.cu" }))).toBe(true);
    expect(isSameOriginRequest(post({ origin: "https://evil.example", host: "omni.cu" }))).toBe(false);
    expect(isSameOriginRequest(post({ host: "omni.cu", "sec-fetch-site": "cross-site" }))).toBe(false);
    expect(isSameOriginRequest(post({ host: "omni.cu", "sec-fetch-site": "same-origin" }))).toBe(true);
    expect(isSameOriginRequest(post({ host: "omni.cu" }))).toBe(true);
  });

  it("sanitizes admin redirect targets", () => {
    expect(sanitizeAdminNext("/admin/productos?tab=1")).toBe("/admin/productos?tab=1");
    expect(sanitizeAdminNext("https://evil.example/admin")).toBe("/admin");
    expect(sanitizeAdminNext("//evil.example/admin")).toBe("/admin");
    expect(sanitizeAdminNext("/admin\\evil")).toBe("/admin");
    expect(sanitizeAdminNext("/login")).toBe("/admin");
    expect(sanitizeAdminNext(null)).toBe("/admin");
  });

  it("only marks cookies Secure on HTTPS requests", () => {
    const plain = sessionCookieOptions(new Request("http://localhost:3215/api/admin/login"), 3600);
    expect(plain).toEqual({ httpOnly: true, sameSite: "lax", secure: false, path: "/", maxAge: 3600 });
    const https = sessionCookieOptions(post({ "x-forwarded-proto": "https" }), 3600);
    expect(https.secure).toBe(true);
    expect(isHttpsRequest(post({ "x-forwarded-proto": "https" }))).toBe(true);
    expect(isHttpsRequest(new Request("http://localhost:3215/"))).toBe(false);
  });

  it("extracts the first forwarded client IP", () => {
    expect(getClientIp(post({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }))).toBe("203.0.113.7");
    expect(getClientIp(post({ "x-real-ip": "203.0.113.8" }))).toBe("203.0.113.8");
    expect(getClientIp(post({}))).toBe("local");
  });

  it("limits repeated attempts within a fixed window", () => {
    const key = `test-rl-${Date.now()}`;
    for (let i = 0; i < 3; i += 1) expect(checkRateLimit(key, 3, 10000).allowed).toBe(true);
    const blocked = checkRateLimit(key, 3, 10000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfter).toBeGreaterThan(0);
    resetRateLimit(key);
    expect(checkRateLimit(key, 3, 10000).allowed).toBe(true);
  });
});

import type { AppEnv } from "./cloudflare";

const COOKIE_NAME = "rp_admin";
const SESSION_VERSION = "v2";
const SESSION_DEFAULT_SECONDS = 2 * 24 * 60 * 60;
const SESSION_MAX_SECONDS = 4 * 24 * 60 * 60;
const SESSION_REFRESH_SECONDS = 2 * 60 * 60;
const SESSION_DEFAULT_MS = SESSION_DEFAULT_SECONDS * 1000;
const SESSION_MAX_MS = SESSION_MAX_SECONDS * 1000;
const SESSION_REFRESH_MS = SESSION_REFRESH_SECONDS * 1000;

interface AdminSession {
  issuedAt: number;
  expiresAt: number;
}

function toHex(buffer: ArrayBuffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function sessionSignature(env: AppEnv, issuedAt: number, expiresAt: number) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`rp-admin:${env.P || "masteradmin"}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return toHex(await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${SESSION_VERSION}:${issuedAt}:${expiresAt}`)
  ));
}

function sameSecret(left: string, right: string) {
  const leftBytes = new TextEncoder().encode(left);
  const rightBytes = new TextEncoder().encode(right);
  if (leftBytes.length !== rightBytes.length) return false;
  let difference = 0;
  for (let index = 0; index < leftBytes.length; index += 1) {
    difference |= leftBytes[index] ^ rightBytes[index];
  }
  return difference === 0;
}

function isSecureRequest(request?: Request) {
  if (!request) return false;
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  return request.url.startsWith("https://") || forwardedProto === "https";
}

function readAdminToken(request: Request) {
  const cookie = request.headers.get("cookie") || "";
  for (const part of cookie.split(";")) {
    const [name, ...value] = part.trim().split("=");
    if (name === COOKIE_NAME) {
      try {
        return decodeURIComponent(value.join("="));
      } catch {
        return "";
      }
    }
  }
  return "";
}

async function buildSessionToken(env: AppEnv, session: AdminSession) {
  const signature = await sessionSignature(env, session.issuedAt, session.expiresAt);
  return `${SESSION_VERSION}.${session.issuedAt.toString(36)}.${session.expiresAt.toString(36)}.${signature}`;
}

async function parseSessionToken(env: AppEnv, token: string): Promise<AdminSession | null> {
  const [version, issuedValue, expiresValue, signature] = token.split(".");
  if (version !== SESSION_VERSION || !issuedValue || !expiresValue || !signature) return null;

  const issuedAt = Number.parseInt(issuedValue, 36);
  const expiresAt = Number.parseInt(expiresValue, 36);
  if (
    !Number.isSafeInteger(issuedAt)
    || !Number.isSafeInteger(expiresAt)
    || issuedAt <= 0
    || expiresAt <= issuedAt
    || expiresAt > issuedAt + SESSION_MAX_MS
  ) return null;

  const expected = await sessionSignature(env, issuedAt, expiresAt);
  return sameSecret(expected, signature) ? { issuedAt, expiresAt } : null;
}

function cookieHeader(value: string, maxAgeSeconds: number, secure: boolean) {
  const expires = new Date(Date.now() + maxAgeSeconds * 1000).toUTCString();
  return `${COOKIE_NAME}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}; Expires=${expires}${secure ? "; Secure" : ""}`;
}

async function adminCookieForSession(env: AppEnv, session: AdminSession, maxAgeSeconds: number, secure: boolean) {
  return cookieHeader(await buildSessionToken(env, session), maxAgeSeconds, secure);
}

function isActiveSession(session: AdminSession, now = Date.now()) {
  return now < session.expiresAt;
}

export function adminSessionPath(pathname: string) {
  if (pathname === "/api/admin/login" || pathname === "/api/admin/logout") return false;
  return pathname === "/admin"
    || pathname.startsWith("/admin/")
    || pathname === "/table"
    || pathname.startsWith("/table/")
    || pathname === "/302"
    || pathname.startsWith("/302/")
    || pathname.startsWith("/api/admin/");
}

export async function verifyPassword(env: AppEnv, password: string) {
  return (env.P || "masteradmin") === password;
}

export async function isAdmin(request: Request, env: AppEnv) {
  const token = readAdminToken(request);
  if (!token) return false;
  const session = await parseSessionToken(env, token);
  return Boolean(session && isActiveSession(session));
}

export async function refreshAdminSession(request: Request, env: AppEnv) {
  const token = readAdminToken(request);
  if (!token) return { valid: false, cookie: "" };

  const session = await parseSessionToken(env, token);
  if (!session) return { valid: false, cookie: clearAdminCookie(request) };

  const now = Date.now();
  if (!isActiveSession(session, now)) return { valid: false, cookie: clearAdminCookie(request) };

  const expiresAt = Math.min(session.issuedAt + SESSION_MAX_MS, session.expiresAt + SESSION_REFRESH_MS);
  const maxAgeSeconds = Math.max(1, Math.ceil((expiresAt - now) / 1000));
  const renewed: AdminSession = { issuedAt: session.issuedAt, expiresAt };
  return {
    valid: true,
    cookie: await adminCookieForSession(env, renewed, maxAgeSeconds, isSecureRequest(request))
  };
}

export async function adminCookie(env: AppEnv, request?: Request) {
  const now = Date.now();
  const session: AdminSession = { issuedAt: now, expiresAt: now + SESSION_DEFAULT_MS };
  return adminCookieForSession(env, session, SESSION_DEFAULT_SECONDS, isSecureRequest(request));
}

export function clearAdminCookie(request?: Request) {
  return cookieHeader("", 0, isSecureRequest(request));
}

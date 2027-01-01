import type { APIContext } from "astro";
import { getEnv, json, type AppEnv } from "./cloudflare";
import {
  allItems,
  createItem,
  deleteItem,
  getItem,
  publicDownloadPath,
  publicPlaybackPath,
  type H5Player,
  type PseudoItem,
  type PseudoKind
} from "./pseudo";

const H5_PLAYERS: readonly H5Player[] = ["playsvideo", "movi", "select"];
const PSEUDO_KINDS: readonly Exclude<PseudoKind, "file">[] = ["video", "audio", "image"];

function corsHeaders(headers = new Headers()) {
  headers.set("access-control-allow-origin", "*");
  headers.set("access-control-allow-methods", "GET, POST, DELETE, OPTIONS");
  headers.set("access-control-allow-headers", "Authorization, Content-Type, X-API-Key");
  headers.set("access-control-max-age", "86400");
  return headers;
}

export function apiV1Preflight() {
  const headers = corsHeaders();
  headers.set("cache-control", "no-store");
  return new Response(null, { status: 204, headers });
}

export function apiJson(data: unknown, init: ResponseInit = {}) {
  const headers = corsHeaders(new Headers(init.headers));
  headers.set("cache-control", "no-store");
  headers.set("x-content-type-options", "nosniff");
  return json(data, { ...init, headers });
}

export function apiError(message: string, status = 400, details?: unknown) {
  return apiJson({ ok: false, error: message, details }, { status });
}

export function apiV1Enabled(env: AppEnv) {
  const value = String(env.V1 ?? "").trim().toLocaleLowerCase();
  return !["false", "0", "off", "no", "disabled"].includes(value);
}

export function configuredApiKeys(env: AppEnv) {
  return String(env.API ?? "")
    .split(",")
    .map((key) => key.trim())
    .filter(Boolean);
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

function requestApiKey(context: APIContext) {
  const headerKey = context.request.headers.get("x-api-key")?.trim();
  if (headerKey) return headerKey;

  const authorization = context.request.headers.get("authorization")?.trim();
  const bearer = authorization?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
  if (bearer) return bearer;

  return (
    context.url.searchParams.get("key") ||
    context.url.searchParams.get("api_key") ||
    context.url.searchParams.get("apikey") ||
    ""
  ).trim();
}

export async function authorizeApiV1(context: APIContext): Promise<AppEnv | Response> {
  const env = await getEnv(context);
  if (!apiV1Enabled(env)) return apiError("API v1 is disabled.", 404);

  const keys = configuredApiKeys(env);
  if (!keys.length) return apiError("API key is not configured.", 502);

  const provided = requestApiKey(context);
  if (!provided) {
    const response = apiError("API key is required.", 401);
    response.headers.set("www-authenticate", 'Bearer realm="rp-api-v1"');
    return response;
  }
  if (!keys.some((key) => sameSecret(key, provided))) {
    const response = apiError("Invalid API key.", 401);
    response.headers.set("www-authenticate", 'Bearer realm="rp-api-v1"');
    return response;
  }
  return env;
}

export function apiItem(item: PseudoItem) {
  return {
    ...item,
    mediaUrl: publicPlaybackPath(item),
    downloadUrl: publicDownloadPath(item.path)
  };
}

export async function findApiItem(env: AppEnv, idOrPath: string) {
  const value = String(idOrPath || "").trim();
  if (!value) return null;

  const direct = await getItem(env, value);
  if (direct) return direct;
  const items = await allItems(env);
  return items.find((item) => item.id === value) ?? items.find((item) => item.name === value) ?? null;
}

export async function readApiBody(context: APIContext) {
  const body = await context.request.json().catch(() => null);
  return body && typeof body === "object" && !Array.isArray(body) ? body as Record<string, unknown> : {};
}

function textValue(value: unknown) {
  return typeof value === "string" ? value : value == null ? "" : String(value);
}

export function apiTarget(context: APIContext, body: Record<string, unknown> = {}) {
  return (
    textValue(body.id).trim() ||
    textValue(body.path).trim() ||
    textValue(body.name).trim() ||
    context.url.searchParams.get("id")?.trim() ||
    context.url.searchParams.get("path")?.trim() ||
    context.url.searchParams.get("name")?.trim() ||
    ""
  );
}

export async function apiV1List(env: AppEnv) {
  try {
    const items = await allItems(env);
    const paths = items.map((item) => item.path.replace(/^\/root(?=\/|$)/, "") || "/");
    return apiJson({ ok: true, total: paths.length, paths });
  } catch (error) {
    return apiError("List failed.", 500, error instanceof Error ? error.message : error);
  }
}

export async function apiV1View(env: AppEnv, idOrPath: string) {
  if (!idOrPath) return apiError("id, path, or name is required.", 400);
  try {
    const item = await findApiItem(env, idOrPath);
    if (!item) return apiError("Item was not found.", 404);
    return apiJson({ ok: true, item: apiItem(item) });
  } catch (error) {
    return apiError("View failed.", 500, error instanceof Error ? error.message : error);
  }
}

export async function apiV1Delete(env: AppEnv, idOrPath: string) {
  if (!idOrPath) return apiError("id, path, or name is required.", 400);
  try {
    const item = await findApiItem(env, idOrPath);
    if (!item) return apiError("Item was not found.", 404);
    await deleteItem(env, item.id);
    return apiJson({ ok: true, deleted: apiItem(item) });
  } catch (error) {
    return apiError("Delete failed.", 500, error instanceof Error ? error.message : error);
  }
}

export async function apiV1Add(env: AppEnv, body: Record<string, unknown>) {
  const name = textValue(body.name).trim();
  const url = textValue(body.url).trim();
  if (!name) return apiError("name is required.", 400);
  if (!url) return apiError("url is required.", 400);

  const kindValue = textValue(body.kind).trim().toLocaleLowerCase();
  if (kindValue && !PSEUDO_KINDS.includes(kindValue as Exclude<PseudoKind, "file">)) {
    return apiError("kind must be one of video, audio, image.", 400);
  }

  const h5PlayerValue = textValue(body.h5Player).trim();
  if (h5PlayerValue && !H5_PLAYERS.includes(h5PlayerValue as H5Player)) {
    return apiError("h5Player must be one of playsvideo, movi, select.", 400);
  }

  const embeddedMulti =
    body.embeddedMulti === true ||
    body.embeddedMulti === 1 ||
    ["1", "true"].includes(textValue(body.embeddedMulti).trim().toLocaleLowerCase());

  try {
    const item = await createItem(env, {
      folder: textValue(body.folder) || "/root",
      name,
      url,
      kind: (kindValue || "video") as PseudoKind,
      description: textValue(body.description),
      poster: textValue(body.poster),
      sub: textValue(body.sub),
      embeddedMulti,
      h5Player: h5PlayerValue ? h5PlayerValue as H5Player : undefined,
      lrc: textValue(body.lrc),
      lrc2: textValue(body.lrc2),
      lrcRoman: textValue(body.lrcRoman),
      lrc3: textValue(body.lrc3),
      lrc4: textValue(body.lrc4)
    });
    return apiJson({ ok: true, item: apiItem(item) }, { status: 201 });
  } catch (error) {
    return apiError("Create failed.", 400, error instanceof Error ? error.message : error);
  }
}

export function apiV1Info() {
  return apiJson({
    ok: true,
    version: "v1",
    endpoints: {
      list: { method: "GET", path: "/api/v1/list" },
      view: { method: "GET", path: "/api/v1/view?path=/root/example.mp4" },
      delete: { method: "DELETE", path: "/api/v1/delete" },
      add: { method: "POST", path: "/api/v1/add" }
    }
  });
}

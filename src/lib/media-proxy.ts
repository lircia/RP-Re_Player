import type { APIContext } from "astro";
import { getEnv } from "./cloudflare";
import { getItem, normalizeRootPath, publicDownloadPath, type PseudoItem, type PseudoKind, type VideoPathVersion } from "./pseudo";

const forwardedHeaders = ["range", "if-range", "if-none-match", "if-modified-since"];
const redirectStatuses = new Set([301, 302, 303, 307, 308]);
const downloadPrefix = "/api/public/download";
const playbackPrefixes = [
  "/api/v2/video",
  "/api/v3/video",
  "/api/v4/video",
  "/api/v4/sub",
  "/api/v5/video",
  "/api/v2/voice",
  "/api/re/pics",
  downloadPrefix,
  "/api/public/cover"
];
const maxProxyDepth = 5;
const maxRedirects = 5;

function configuredVideoPlayer(item: Pick<PseudoItem, "embeddedMulti" | "h5Player">) {
  return item.embeddedMulti ? item.h5Player ?? "movi" : "default";
}

function isV2Video(item: Pick<PseudoItem, "embeddedMulti" | "h5Player">) {
  const player = configuredVideoPlayer(item);
  return player === "default" || player === "select";
}

function mediaType(name: string) {
  const extension = name.toLowerCase().split(".").pop();
  const types: Record<string, string> = {
    mp4: "video/mp4",
    m4v: "video/mp4",
    webm: "video/webm",
    mov: "video/quicktime",
    mkv: "video/x-matroska",
    mp3: "audio/mpeg",
    m4a: "audio/mp4",
    aac: "audio/aac",
    flac: "audio/flac",
    ogg: "audio/ogg",
    wav: "audio/wav",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    gif: "image/gif",
    webp: "image/webp",
    avif: "image/avif",
    pdf: "application/pdf",
    txt: "text/plain; charset=utf-8",
    md: "text/markdown; charset=utf-8",
    json: "application/json",
    zip: "application/zip",
    "7z": "application/x-7z-compressed",
    rar: "application/vnd.rar"
  };
  return extension ? types[extension] : undefined;
}

export function pseudoPathFromUrl(url: URL, prefix = "/") {
  const base = prefix === "/" ? "" : prefix.replace(/\/+$/, "");
  if (base && url.pathname !== base && !url.pathname.startsWith(`${base}/`)) return null;

  const relative = url.pathname.slice(base.length).replace(/^\/+/, "");
  if (!relative) return "/root";
  const encodedParts = relative.split("/");
  if (encodedParts.some((part) => !part)) return null;
  try {
    const parts = encodedParts.map((part) => decodeURIComponent(part));
    if (parts.some((part) =>
      !part || part === "." || part === ".." || /[\\/\u0000-\u001f\u007f]/.test(part)
    )) return null;
    return normalizeRootPath(`/root/${parts.join("/")}`);
  } catch {
    return null;
  }
}

function contentDispositionName(name: string) {
  try {
    return encodeURIComponent(name).replace(/['()*]/g, (character) =>
      `%${character.charCodeAt(0).toString(16).toUpperCase()}`
    );
  } catch {
    return "media";
  }
}

export async function serveMedia(
  context: APIContext,
  path: string | null,
  method: "GET" | "HEAD",
  options: {
    disposition?: "inline" | "attachment";
    kind?: PseudoKind;
    videoVersion?: VideoPathVersion;
  } = {}
) {
  if (!path || path === "/root") return new Response("Not found.", { status: 404 });

  const proxyDepth = Number(context.request.headers.get("x-rp-media-depth") || "0");
  if (!Number.isFinite(proxyDepth) || proxyDepth < 0 || proxyDepth >= maxProxyDepth) {
    return new Response("Media proxy loop detected.", { status: 508 });
  }

  const env = await getEnv(context);
  const item = await getItem(env, path);
  if (!item) return new Response("Not found.", { status: 404 });
  if (options.kind && item.kind !== options.kind) return new Response("Not found.", { status: 404 });
  if (!options.kind && item.kind === "file") return new Response("Not found.", { status: 404 });
  if (options.videoVersion && item.kind !== "video") return new Response("Not found.", { status: 404 });

  const player = configuredVideoPlayer(item);
  if (options.videoVersion === "v2" && !isV2Video(item)) {
    return new Response("This video is not available through the v2 video endpoint.", { status: 404 });
  }
  if (options.videoVersion === "v3" && player !== "playsvideo") {
    return new Response("This video is not available through the v3 video endpoint.", { status: 404 });
  }
  if (options.videoVersion === "v5" && player !== "movi") {
    return new Response("This video is not available through the v5 video endpoint.", { status: 404 });
  }
  if (options.videoVersion === "v4" && !isV2Video(item)) {
    return new Response("The v4 video endpoint only accepts v2 videos.", { status: 404 });
  }

  let source: URL;
  try {
    source = new URL(item.url);
  } catch {
    return new Response("Invalid media source.", { status: 502 });
  }

  const requestHeaders = new Headers();
  for (const name of forwardedHeaders) {
    const value = context.request.headers.get(name);
    if (value) requestHeaders.set(name, value);
  }
  requestHeaders.set("x-rp-media-depth", String(proxyDepth + 1));

  if (source.protocol === "file:") {
    if (env.RP_LOCAL_BG !== "1" || !env.RP_LOCAL_MEDIA_TOKEN || source.host) {
      return new Response("Local media is available only in the Local version.", { status: 502 });
    }
    const localSource = new URL("http://127.0.0.1:12068/media");
    localSource.searchParams.set("source", source.href);
    source = localSource;
    requestHeaders.set("x-rp-local-token", env.RP_LOCAL_MEDIA_TOKEN);
  }

  let upstream: Response | undefined;
  let currentSource = source;
  for (let redirects = 0; redirects <= maxRedirects; redirects += 1) {
    const selfDownloadPath = publicDownloadPath(item.path);
    const isInternalProxy = currentSource.origin === context.url.origin &&
      (currentSource.pathname === context.url.pathname ||
        currentSource.pathname === selfDownloadPath ||
        playbackPrefixes.some((prefix) => currentSource.pathname === prefix || currentSource.pathname.startsWith(`${prefix}/`)));
    if ((currentSource.protocol !== "http:" && currentSource.protocol !== "https:") || isInternalProxy) {
      return new Response("Invalid media source.", { status: 502 });
    }

    try {
      upstream = await fetch(currentSource, { method, headers: requestHeaders, redirect: "manual" });
    } catch {
      return new Response("Media source is unavailable.", { status: 502 });
    }

    const location = upstream.headers.get("location");
    if (!redirectStatuses.has(upstream.status) || !location) break;
    if (redirects === maxRedirects) return new Response("Media source redirected too many times.", { status: 502 });
    try {
      currentSource = new URL(location, currentSource);
    } catch {
      return new Response("Invalid media redirect.", { status: 502 });
    }
  }
  if (!upstream) return new Response("Media source is unavailable.", { status: 502 });

  const headers = new Headers(upstream.headers);
  headers.delete("set-cookie");
  headers.delete("set-cookie2");
  const contentType = headers.get("content-type")?.toLowerCase() || "";
  if (!contentType || contentType.startsWith("application/octet-stream")) {
    const inferredType = mediaType(item.name);
    if (inferredType) headers.set("content-type", inferredType);
  }
  headers.set("content-disposition", `${options.disposition || "inline"}; filename*=UTF-8''${contentDispositionName(item.name)}`);

  // Movi issues its own byte-range requests and deliberately asks the browser
  // not to reuse a cached 200 response for them. Keep this endpoint out of
  // Workers Cache as well: Workers Cache does not store a Worker-generated 206
  // response, and turning it into a synthetic 200 here would make the range
  // contract ambiguous for the player.
  if (options.disposition !== "attachment") headers.set("cache-control", "no-store");

  return new Response(method === "HEAD" ? null : upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers
  });
}

function subtitleType(url: URL) {
  const extension = url.pathname.toLowerCase().split(".").pop();
  if (extension === "vtt") return "text/vtt; charset=utf-8";
  if (extension === "srt") return "application/x-subrip; charset=utf-8";
  return "text/x-ssa; charset=utf-8";
}

function subtitleName(item: PseudoItem, url: URL) {
  const encodedName = url.pathname.split("/").pop();
  if (encodedName) {
    try {
      const decodedName = decodeURIComponent(encodedName);
      if (decodedName) return decodedName;
    } catch {}
  }
  return `${item.name.replace(/\.[^.]+$/, "") || "subtitle"}.ass`;
}

export async function serveV4Subtitle(
  context: APIContext,
  path: string | null,
  method: "GET" | "HEAD"
) {
  if (!path || path === "/root") return new Response("Not found.", { status: 404 });

  const item = await getItem(await getEnv(context), path);
  if (!item || item.kind !== "video" || !isV2Video(item) || !item.sub) {
    return new Response("Not found.", { status: 404 });
  }

  let source: URL;
  try {
    source = new URL(item.sub);
  } catch {
    return new Response("Invalid subtitle source.", { status: 502 });
  }

  const requestHeaders = new Headers({ accept: "text/plain,*/*;q=0.8" });
  for (const name of ["if-none-match", "if-modified-since"]) {
    const value = context.request.headers.get(name);
    if (value) requestHeaders.set(name, value);
  }

  let upstream: Response | undefined;
  let currentSource = source;
  for (let redirects = 0; redirects <= maxRedirects; redirects += 1) {
    const isInternalProxy = currentSource.origin === context.url.origin &&
      (currentSource.pathname === context.url.pathname ||
        currentSource.pathname === "/api/public/sub" ||
        currentSource.pathname === "/api/v4/sub" ||
        currentSource.pathname.startsWith("/api/v4/sub/"));
    if ((currentSource.protocol !== "http:" && currentSource.protocol !== "https:") || isInternalProxy) {
      return new Response("Invalid subtitle source.", { status: 502 });
    }

    try {
      upstream = await fetch(currentSource, { method, headers: requestHeaders, redirect: "manual" });
    } catch {
      return new Response("Subtitle source is unavailable.", { status: 502 });
    }

    const location = upstream.headers.get("location");
    if (!redirectStatuses.has(upstream.status) || !location) break;
    if (redirects === maxRedirects) {
      return new Response("Subtitle source redirected too many times.", { status: 502 });
    }
    try {
      currentSource = new URL(location, currentSource);
    } catch {
      return new Response("Invalid subtitle redirect.", { status: 502 });
    }
  }

  if (!upstream || (!upstream.ok && upstream.status !== 304)) {
    return new Response("Subtitle source is unavailable.", { status: 502 });
  }

  const headers = new Headers(upstream.headers);
  headers.delete("set-cookie");
  headers.delete("set-cookie2");
  const contentType = headers.get("content-type")?.toLowerCase() || "";
  if (!contentType || contentType.startsWith("application/octet-stream")) {
    headers.set("content-type", subtitleType(currentSource));
  }
  headers.set("content-disposition", `inline; filename*=UTF-8''${contentDispositionName(subtitleName(item, currentSource))}`);
  headers.set("cache-control", "public, max-age=300");
  headers.set("access-control-allow-origin", "*");

  return new Response(method === "HEAD" || upstream.status === 304 ? null : upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers
  });
}

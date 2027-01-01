import type { APIRoute } from "astro";
import { fontSource } from "@lib/font-sources";

export const GET: APIRoute = async ({ url, request }) => {
  const target = url.searchParams.get("url") ?? "";
  const source = target.length <= 7600 ? fontSource(target) : undefined;
  if (!source) return new Response("Unsupported font source", { status: 400 });
  try {
    const upstream = await fetch(source, {
      redirect: "manual", signal: AbortSignal.any([request.signal, AbortSignal.timeout(7000)])
    });
    if (!upstream.ok || Number(upstream.headers.get("content-length")) > 32 * 1024 * 1024) {
      await upstream.body?.cancel();
      return new Response("Font not available", { status: upstream.status === 404 ? 404 : 502 });
    }
    return new Response(upstream.body, {
      headers: {
        "content-type": source.hostname === "fonts.googleapis.com" ? "text/css; charset=utf-8" : "application/octet-stream",
        "cache-control": "public, max-age=86400",
        "x-content-type-options": "nosniff"
      }
    });
  } catch {
    return new Response("Font not available", { status: 502 });
  }
};

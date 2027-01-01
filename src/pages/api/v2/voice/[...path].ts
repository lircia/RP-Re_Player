import type { APIRoute } from "astro";
import { pseudoPathFromUrl, serveMedia } from "@lib/media-proxy";

export const prerender = false;
const prefix = "/api/v2/voice";

export const GET: APIRoute = (context) => serveMedia(context, pseudoPathFromUrl(context.url, prefix), "GET", { kind: "audio" });
export const HEAD: APIRoute = (context) => serveMedia(context, pseudoPathFromUrl(context.url, prefix), "HEAD", { kind: "audio" });

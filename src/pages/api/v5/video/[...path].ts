import type { APIRoute } from "astro";
import { pseudoPathFromUrl, serveMedia } from "@lib/media-proxy";

export const prerender = false;
const prefix = "/api/v5/video";

export const GET: APIRoute = (context) => serveMedia(context, pseudoPathFromUrl(context.url, prefix), "GET", { kind: "video", videoVersion: "v5" });
export const HEAD: APIRoute = (context) => serveMedia(context, pseudoPathFromUrl(context.url, prefix), "HEAD", { kind: "video", videoVersion: "v5" });

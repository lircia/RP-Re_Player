import type { APIRoute } from "astro";
import { pseudoPathFromUrl, serveMedia } from "@lib/media-proxy";

export const prerender = false;
const prefix = "/api/re/pics";

export const GET: APIRoute = (context) => serveMedia(context, pseudoPathFromUrl(context.url, prefix), "GET", { kind: "image" });
export const HEAD: APIRoute = (context) => serveMedia(context, pseudoPathFromUrl(context.url, prefix), "HEAD", { kind: "image" });

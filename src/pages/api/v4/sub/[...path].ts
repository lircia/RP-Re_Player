import type { APIRoute } from "astro";
import { pseudoPathFromUrl, serveV4Subtitle } from "@lib/media-proxy";

export const prerender = false;
const prefix = "/api/v4/sub";

export const GET: APIRoute = (context) => serveV4Subtitle(context, pseudoPathFromUrl(context.url, prefix), "GET");
export const HEAD: APIRoute = (context) => serveV4Subtitle(context, pseudoPathFromUrl(context.url, prefix), "HEAD");

import type { APIRoute } from "astro";
import { json } from "@lib/cloudflare";
import { isLanguageCode, translationsForLanguage } from "@lib/locales";

export const GET: APIRoute = ({ url }) => {
  const language = url.searchParams.get("lang") || "en";
  if (!isLanguageCode(language)) return json({ ok: false, error: "Unsupported language." }, { status: 400 });
  return json(
    { ok: true, language, translations: translationsForLanguage(language) },
    { headers: { "cache-control": "public, max-age=86400" } }
  );
};

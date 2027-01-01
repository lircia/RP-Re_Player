import type { APIRoute } from "astro";
import { json } from "@lib/cloudflare";
import { clearAdminCookie } from "@lib/admin";

export const POST: APIRoute = async (context) => {
  return json(
    { ok: true },
    {
      headers: {
        "set-cookie": clearAdminCookie(context.request)
      }
    }
  );
};

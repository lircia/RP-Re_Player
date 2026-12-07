import type { APIRoute } from "astro";
import { apiTarget, apiV1Preflight, apiV1View, authorizeApiV1, readApiBody } from "@lib/api-v1";

export const OPTIONS: APIRoute = () => apiV1Preflight();

const handle: APIRoute = async (context) => {
  const env = await authorizeApiV1(context);
  if (env instanceof Response) return env;
  const body = context.request.method === "POST" ? await readApiBody(context) : {};
  return apiV1View(env, apiTarget(context, body));
};

export const GET = handle;
export const POST = handle;

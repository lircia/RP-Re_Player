import type { APIRoute } from "astro";
import { apiTarget, apiV1Delete, apiV1Preflight, authorizeApiV1, readApiBody } from "@lib/api-v1";

export const OPTIONS: APIRoute = () => apiV1Preflight();

const handle: APIRoute = async (context) => {
  const env = await authorizeApiV1(context);
  if (env instanceof Response) return env;
  const body = context.request.method === "POST" || context.request.method === "DELETE"
    ? await readApiBody(context)
    : {};
  return apiV1Delete(env, apiTarget(context, body));
};

export const DELETE = handle;
export const POST = handle;

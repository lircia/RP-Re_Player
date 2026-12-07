import type { APIRoute } from "astro";
import { apiV1Add, apiV1Preflight, authorizeApiV1, readApiBody } from "@lib/api-v1";

export const OPTIONS: APIRoute = () => apiV1Preflight();

export const POST: APIRoute = async (context) => {
  const env = await authorizeApiV1(context);
  if (env instanceof Response) return env;
  return apiV1Add(env, await readApiBody(context));
};

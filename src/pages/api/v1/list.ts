import type { APIRoute } from "astro";
import { apiV1List, apiV1Preflight, authorizeApiV1 } from "@lib/api-v1";

export const OPTIONS: APIRoute = () => apiV1Preflight();

const handle: APIRoute = async (context) => {
  const env = await authorizeApiV1(context);
  if (env instanceof Response) return env;
  return apiV1List(env);
};

export const GET = handle;
export const POST = handle;

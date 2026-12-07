import type { APIRoute } from "astro";
import { apiV1List, authorizeApiV1 } from "@lib/api-v1";

const handle: APIRoute = async (context) => {
  const env = await authorizeApiV1(context);
  if (env instanceof Response) return env;
  return apiV1List(env);
};

export const GET = handle;
export const POST = handle;

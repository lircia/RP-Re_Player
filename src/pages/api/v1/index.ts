import type { APIRoute } from "astro";
import { apiV1Info, authorizeApiV1 } from "@lib/api-v1";

export const GET: APIRoute = async (context) => {
  const env = await authorizeApiV1(context);
  if (env instanceof Response) return env;
  return apiV1Info();
};

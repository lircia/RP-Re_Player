import type { MiddlewareHandler } from "astro";
import { getEnv } from "@lib/cloudflare";
import { routeForChinaCloudIp } from "@lib/ip";

export const onRequest: MiddlewareHandler = async (context, next) => {
  const pathname = context.url.pathname;
  const isPublicEntry =
    pathname === "/" ||
    pathname === "/Local" ||
    pathname === "/Local/" ||
    pathname.startsWith("/Local/");

  if (isPublicEntry && (context.request.method === "GET" || context.request.method === "HEAD")) {
    const env = await getEnv(context);
    const redirect = await routeForChinaCloudIp(context.request, env);
    if (redirect) return Response.redirect(redirect, 302);
  }

  return next();
};

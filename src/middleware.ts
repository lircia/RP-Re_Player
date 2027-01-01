import type { MiddlewareHandler } from "astro";
import { getEnv } from "@lib/cloudflare";
import { adminSessionPath, refreshAdminSession } from "@lib/admin";
import { routeForChinaCloudIp } from "@lib/ip";
import { isRedirectManagementPath, r302Mode } from "@lib/r302-control";
import { r302MisconfiguredResponse, redirectDisabledResponse } from "@lib/r302-error";
import { redirectTargetForPublicPath } from "@lib/redirect-mounts";
import { isRetiredVisitorPath, isVisitorPublicPath } from "@lib/visitor-route";

export const onRequest: MiddlewareHandler = async (context, next) => {
  const pathname = context.url.pathname;
  if (isRetiredVisitorPath(pathname)) {
    return new Response("Not Found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
    });
  }
  const env = await getEnv(context);
  const mode = r302Mode(env);
  if (mode === "invalid") return r302MisconfiguredResponse(context.request, env);
  if (isRedirectManagementPath(pathname) && mode !== "enabled") return redirectDisabledResponse();

  if (mode === "enabled" && isVisitorPublicPath(pathname)) {
    const target = await redirectTargetForPublicPath(env, pathname);
    if (target && target !== pathname) return Response.redirect(new URL(target, context.url), 302);
  }

  const publicEntry = isVisitorPublicPath(pathname);
  if (publicEntry && (context.request.method === "GET" || context.request.method === "HEAD")) {
    const redirect = await routeForChinaCloudIp(context.request, env);
    if (redirect) return Response.redirect(redirect, 302);
  }
  if (pathname === "/Tree" || pathname.startsWith("/Tree/")) {
    return context.rewrite(new URL(`/tree${pathname.slice("/Tree".length)}`, context.url));
  }
  const response = await next();
  if (adminSessionPath(pathname)) {
    const refreshed = await refreshAdminSession(context.request, env);
    if (refreshed.cookie) {
      const headers = new Headers(response.headers);
      headers.append("set-cookie", refreshed.cookie);
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    }
  }
  return response;
};

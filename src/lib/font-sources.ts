export const githubFontRoot = "https://raw.githubusercontent.com/lircia/RP-Re_Player/main/public/fonts/";
export const githubFontMirrors = [
  "https://hello.rein.ccwu.cc/",
  "https://hello.reins.cyou/",
] as const;
export const googleCss = "https://fonts.googleapis.com/css2";

function githubFontSource(url: URL) {
  if (!url.href.startsWith(githubFontRoot) || url.search) return;
  const relative = url.pathname.split("/").slice(5).map(decodeURIComponent);
  if (relative.some((part) => !part || part === "." || part === ".." || /[\\/\u0000-\u001f]/.test(part))) return;
  if (/\.(woff2?|otf|ttf|ttc)$/i.test(relative.at(-1) ?? "")) return url;
}

function mirroredGithubFontSource(url: URL) {
  if (!githubFontMirrors.some((mirror) => url.href.startsWith(mirror)) || url.search) return;
  try {
    return githubFontSource(new URL(url.href.slice(url.origin.length + 1))) ? url : undefined;
  } catch { /* The mirrored URL does not contain a valid target. */ }
}

export function fontSource(value: string): URL | undefined {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port || url.hash) return;
    if (githubFontSource(url) || mirroredGithubFontSource(url)) return url;
    if (url.origin === "https://fonts.googleapis.com" && url.pathname === "/css2") return url;
    if (url.origin === "https://fonts.gstatic.com" && /\.(woff2?|otf|ttf)$/i.test(url.pathname)) return url;
  } catch { /* URL or encoding is invalid */ }
}

export function fontProxyUrl(source: string) {
  return "/api/public/font?url=" + encodeURIComponent(source);
}

export function fontRaceUrls(value: string) {
  const source = fontSource(value);
  if (!source) return [];
  const candidates = [source.href, fontProxyUrl(source.href)];
  if (githubFontSource(source)) {
    for (const mirror of githubFontMirrors) {
      const mirrored = mirror + source.href;
      candidates.push(mirrored, fontProxyUrl(mirrored));
    }
  }
  return [...new Set(candidates)];
}

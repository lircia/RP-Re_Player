import { fontRaceUrls, githubFontRoot, googleCss } from "./font-sources";

const normalize = (name: string) => name.normalize("NFKC").trim().replace(/^@/, "").replace(/[\s_-]+/g, " ").toLowerCase();
let manifest: Promise<Map<string, string>> | undefined;

function fontIndex() {
  return manifest ??= fetch("/subtitle-fonts.json", { signal: AbortSignal.timeout(4000) })
    .then(async (response) => response.ok ? await response.json() as Record<string, string> : {})
    .then((entries) => new Map(Object.entries(entries).map(([name, path]) => [normalize(name), path])))
    .catch(() => new Map());
}

async function raceFont<T>(url: string, decode: (bytes: ArrayBuffer) => T): Promise<T | undefined> {
  const candidates = fontRaceUrls(url);
  if (!candidates.length) return;
  const cancel = new AbortController();
  const signal = AbortSignal.any([cancel.signal, AbortSignal.timeout(7000)]);
  try {
    return await Promise.any(candidates.map(async (candidate) => {
      const response = await fetch(candidate, { signal, cache: "force-cache" });
      if (!response.ok || Number(response.headers.get("content-length")) > 32 * 1024 * 1024) throw new Error("Font unavailable");
      const bytes = await response.arrayBuffer();
      return decode(bytes);
    }));
  } catch { return undefined; }
  finally { cancel.abort(); }
}

const decodeText = (bytes: ArrayBuffer) => new TextDecoder().decode(bytes);
function decodeFont(buffer: ArrayBuffer) {
  const signature = decodeText(buffer.slice(0, 4));
  if (!["wOF2", "wOFF", "OTTO", "ttcf", "\0\u0001\0\0"].includes(signature)) throw new Error("Invalid font data");
  return new Uint8Array(buffer);
}
function glyphsIn(script: string) {
  const content = script.split(/\r?\n/).filter((line) => /^Dialogue:/i.test(line))
    .map((line) => line.split(",").slice(9).join(",").replace(/\{[^}]*\}|\\[Nh]/g, "")).join("");
  const glyphs = new Set([...content].filter((char) => char >= " "));
  const chunks: string[] = [];
  let chunk = "";
  let length = 0;
  for (const char of glyphs) {
    const size = encodeURIComponent(char).length;
    if (length + size > 3000) { chunks.push(chunk); chunk = ""; length = 0; }
    chunk += char;
    length += size;
  }
  if (chunk) chunks.push(chunk);
  return chunks.length ? chunks : [""];
}

async function loadFont(index: Map<string, string>, name: string, glyphs: string[]) {
  const spelling = name.replace(/^@/, "").trim();
  const key = normalize(spelling);
  const path = index.get(key) ?? index.get(key + " regular");
  if (path?.startsWith("/fonts/")) {
    const font = await raceFont(githubFontRoot + path.slice(7), decodeFont);
    if (font) return [font];
  }
  if (!/^[\p{L}\p{N} ._-]{1,96}$/u.test(spelling)) return [];
  const results = await Promise.all(glyphs.map(async (text) => {
    const url = new URL(googleCss);
    url.searchParams.set("family", spelling);
    if (text) url.searchParams.set("text", text);
    const resource = await raceFont(url.href, (bytes) => {
      const src = decodeText(bytes).match(/url\(["']?(https:\/\/fonts\.gstatic\.com\/[^)"'\s]+)/)?.[1];
      if (!src) throw new Error("Invalid font stylesheet");
      return src;
    });
    return resource ? raceFont(resource, decodeFont) : undefined;
  }));
  return results.filter((result) => result !== undefined);
}

export async function subtitleFonts(script: string) {
  const names = new Set<string>();
  for (const line of script.split(/\r?\n/)) {
    const font = line.match(/^\s*Style\s*:\s*[^,]+,\s*([^,]+)/i)?.[1]?.trim();
    if (font) names.add(font);
  }
  for (const match of script.matchAll(/\\fn([^\\}]+)/gi)) names.add(match[1].trim());
  const defaultFont = /[\u3040-\u30ff]/.test(script) ? "Noto Sans JP" : /[\u3400-\u9fff]/.test(script) ? "Noto Sans SC" : "Liberation Sans";
  const all = [...new Set([defaultFont, ...names])].slice(0, 16);
  const index = await fontIndex();
  const glyphs = glyphsIn(script);
  const results = await Promise.all(all.map(async (name) => ({ name, faces: await loadFont(index, name, glyphs) })));
  const availableFonts: Record<string, Uint8Array> = Object.create(null);
  const fonts: Uint8Array[] = [];
  for (const { name, faces } of results) {
    if (!faces.length) continue;
    if (name === defaultFont || faces.length > 1) fonts.push(...faces);
    availableFonts[name.replace(/^@/, "").toLowerCase()] = faces[0];
  }
  return { fonts, availableFonts, defaultFont: fonts.length && availableFonts[defaultFont.toLowerCase()] ? defaultFont : undefined };
}

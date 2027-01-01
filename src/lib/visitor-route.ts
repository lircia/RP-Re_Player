export const VISITOR_TREE_PATH = "/Tree";

const reservedPrefixes = ["/api", "/admin", "/setup", "/table", "/302", "/tree", "/_astro", "/fonts", "/media", "/lang"];
const reservedFiles = new Set(["/favicon.ico", "/robots.txt", "/sitemap.xml"]);
const retiredPrefixes = ["/loading", "/re"];

export function isRetiredVisitorPath(pathname: string) {
  const value = String(pathname || "/").toLocaleLowerCase();
  return retiredPrefixes.some((prefix) => value === prefix || value.startsWith(`${prefix}/`));
}

export function isVisitorPublicPath(pathname: string) {
  const value = String(pathname || "/").toLocaleLowerCase();
  return value === "/" || !reservedFiles.has(value) && !reservedPrefixes.some((prefix) => value === prefix || value.startsWith(`${prefix}/`));
}

export function visitorUrl(path: string) {
  const relative = String(path || "/root")
    .replace(/^\/root(?=\/|$)/, "")
    .replace(/^\/+|\/+$/g, "");
  if (!relative) return "/";
  if (relative.toLocaleLowerCase() === "tree" || relative.toLocaleLowerCase().startsWith("tree/")) {
    const treeRelative = relative.slice("tree".length).replace(/^\/+/, "");
    return treeRelative
      ? `${VISITOR_TREE_PATH}/${treeRelative.split("/").map((part) => encodeURIComponent(part)).join("/")}`
      : VISITOR_TREE_PATH;
  }
  return `/${relative.split("/").map((part) => encodeURIComponent(part)).join("/")}`;
}

function pseudoPathFromRelative(relative: string, root: "root" | "tree") {
  if (!relative) return root === "tree" ? "/root/tree" : "/root";
  const encodedParts = relative.split("/");
  if (encodedParts.some((part) => !part)) return null;
  try {
    const parts = encodedParts.map((part) => decodeURIComponent(part));
    if (parts.some((part) =>
      !part || part === "." || part === ".." || /[\\/\u0000-\u001f\u007f]/.test(part)
    )) return null;
    return `/root/${root === "tree" ? "tree/" : ""}${parts.join("/")}`;
  } catch {
    return null;
  }
}

export function pseudoPathFromVisitorUrl(pathname: string) {
  const value = String(pathname || "/").replace(/\/$/, "") || "/";
  if (!isVisitorPublicPath(value)) return null;
  if (value === VISITOR_TREE_PATH || value.toLocaleLowerCase() === "/tree") return "/root/tree";
  if (value.toLocaleLowerCase().startsWith("/tree/")) {
    return pseudoPathFromRelative(value.slice("/tree/".length), "tree");
  }
  if (value === "/") return "/root";
  return pseudoPathFromRelative(value.slice(1), "root");
}

export function parentPseudoPath(path: string) {
  const parts = path.split("/").filter(Boolean);
  parts.pop();
  return parts.length > 1 ? `/${parts.join("/")}` : "/root";
}

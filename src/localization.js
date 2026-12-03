import { photoSizes } from "./photo-sizes.js";

// Only these routes have complete Hindi content. Other pages remain English.
export const hindiRouteIds = [
  "",
  "resize-image",
  "cm-to-pixels",
  ...photoSizes.map(({ slug }) => `resize-image/${slug}`),
];
export function isHindiRoute(id) {
  return hindiRouteIds.includes(id);
}
export function stripLocale(path) {
  return path.replace(/^\/hi(?=\/|[?#]|$)/, "").replace(/^(?=[?#]|$)/, "/");
}
export function localizeHref(path, locale) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const base = stripLocale(path);
  const pathname = base.split(/[?#]/)[0];
  const id = pathname.replace(/^\/|\/$/g, "");
  if (locale !== "hi" || !isHindiRoute(id)) return base;
  return "/hi" + (id ? "/" + id : "") + base.slice(pathname.length);
}

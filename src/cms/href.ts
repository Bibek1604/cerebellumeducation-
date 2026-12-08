/**
 * Link checks shared by the editor (live warning) and the server (save check).
 * Plain functions only, so the client bundle can import them.
 */

/** The link if it is safe to put in an href, otherwise "". */
export function safeHref(v: unknown): string {
  const s = typeof v === "string" ? v.replace(/\u0000/g, "").trim().slice(0, 500) : "";
  if (!s) return "";
  if (s.startsWith("/") && !s.startsWith("//")) return s;
  if (s.startsWith("#")) return s;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(s)) {
    try {
      const u = new URL(s);
      return ["http:", "https:", "mailto:", "tel:"].includes(u.protocol) ? s : "";
    } catch {
      return "";
    }
  }
  return "";
}

/** Why a link address can't be used, or null when it is fine (or empty). */
export function hrefProblem(v: unknown): string | null {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s || safeHref(s)) return null;
  if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(s)) return `Add https:// at the start, e.g. https://${s}`;
  return "Use a page on this site starting with / (e.g. /contact) or a full link starting with https://";
}

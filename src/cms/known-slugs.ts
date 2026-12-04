import { allDestinations } from "@/data/destinations";
import { allProgrammes } from "@/data/programmes";
import { seedPosts } from "@/data/posts";
import { readContent } from "./store-core";

/**
 * Slugs that have a page, for Proxy to answer unknown addresses with a real 404.
 * With Cache Components a page's own notFound() runs after the 200 header is sent,
 * so the check has to happen before the page starts (see Next docs: loading.js → Status codes).
 *
 * Mirrors the rules in cms/destinations.ts, cms/programmes.ts and cms/media.ts:
 * an item counts when it is enabled and has a name/title and a slug.
 */

export type Kind = "destinations" | "programs" | "blog";

const SOURCES: Record<Kind, { key: string; list: string; name: string; defaults: () => string[] }> = {
  destinations: { key: "settings:destinations", list: "countries", name: "name", defaults: () => allDestinations.filter((d) => d.enabled).map((d) => d.slug) },
  programs: { key: "settings:programmes", list: "list", name: "name", defaults: () => allProgrammes.filter((p) => p.enabled).map((p) => p.slug) },
  blog: { key: "settings:blog", list: "posts", name: "title", defaults: () => seedPosts.map((p) => p.slug) },
};

/** Matches the content cache in cms/content.ts: changes in the Admin Panel show within seconds. */
const TTL_MS = 10_000;
const cache = new Map<Kind, { at: number; slugs: Set<string> }>();

async function load(kind: Kind): Promise<Set<string>> {
  const src = SOURCES[kind];
  const stored = (await readContent(src.key))?.data as { data?: Record<string, unknown> } | undefined;
  const list = stored?.data?.[src.list];
  if (!Array.isArray(list)) return new Set(src.defaults());
  return new Set(
    (list as Record<string, unknown>[])
      .filter((r) => r && r.enabled !== false && typeof r.slug === "string" && r.slug && r[src.name])
      .map((r) => r.slug as string),
  );
}

/** true / false when known; null when storage could not be read (callers then let the page decide). */
export async function slugExists(kind: Kind, slug: string): Promise<boolean | null> {
  const hit = cache.get(kind);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.slugs.has(slug);
  try {
    const slugs = await load(kind);
    cache.set(kind, { at: Date.now(), slugs });
    return slugs.has(slug);
  } catch {
    return hit ? hit.slugs.has(slug) : null;
  }
}

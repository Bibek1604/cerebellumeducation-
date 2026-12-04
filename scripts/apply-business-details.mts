/**
 * Copy the business details and SEO updates of December 2026 into content that
 * was already saved in the Admin Panel (database or .data files).
 *
 *   npm run content:apply-details            # apply
 *   npm run content:apply-details -- --dry   # only show what would change
 *
 * Saved content wins over the built-in defaults, so without this a site whose
 * admin pages were saved before keeps the old values. The script is safe to run
 * more than once: it only fills fields that are empty, or still hold the exact
 * old built-in value. Anything an editor typed by hand is left alone.
 */
import { siteConfig } from "@/config/site";
import { readContent, usingDatabase, writeContent } from "@/cms/store-core";
import { getEntry, type SettingsEntry } from "@/cms/schema";
import { homeDefaults } from "@/cms/schema-home";
import { destinationsDefaults } from "@/cms/schema-destinations";
import { programmesDefaults } from "@/cms/schema-programmes";
import { blogDefaults } from "@/cms/schema-media";

const dry = process.argv.includes("--dry");
const BY = "script:apply-business-details";
type Obj = Record<string, unknown>;
const changes: string[] = [];

const empty = (v: unknown) => v === undefined || v === null || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && v.length === 0);

/** Set obj[key] when it is empty or equals one of the old built-in values. */
function fill(obj: Obj, key: string, value: unknown, label: string, old: unknown[] = []) {
  if (empty(obj[key]) || old.includes(obj[key])) {
    if (JSON.stringify(obj[key]) === JSON.stringify(value)) return;
    obj[key] = value;
    changes.push(label);
  }
}

async function update(key: string, apply: (data: Obj) => void) {
  const stored = await readContent(key);
  if (!stored) {
    console.log(`· ${key}: never saved in the Admin Panel, the new built-in content is already used.`);
    return;
  }
  const before = changes.length;
  const content = structuredClone(stored.data) as Obj;
  apply(content);
  const made = changes.slice(before);
  if (!made.length) {
    console.log(`· ${key}: already up to date.`);
    return;
  }
  console.log(`${dry ? "~" : "✓"} ${key}:\n    ${made.join("\n    ")}`);
  if (!dry) await writeContent(key, content, BY);
}

/* ── Contact details & company ── */
await update("settings:site", (content) => {
  const data = (content.data ??= {}) as Obj;
  const defaults = (getEntry("settings:site") as SettingsEntry).defaults().data;
  const c = (data.contact ??= {}) as Obj;
  const src = siteConfig.contact;
  fill(c, "email", src.email, `email → ${src.email}`);
  fill(c, "phone", src.phone, `phone → ${src.phone}`);
  fill(c, "phoneHref", src.phoneHref, "phone (dialling)");
  fill(c, "whatsapp", src.whatsapp, "WhatsApp");
  fill(c, "mapEmbedUrl", src.mapEmbedUrl, "Google Maps embed");
  fill(c, "mapLink", src.mapLink, `map link → ${src.mapLink}`, ["https://www.google.com/maps?cid=6945449508289531818"]);
  const a = (c.address ??= {}) as Obj;
  if (empty(a.line1) || a.line1 === "Ramshah Path") {
    fill(a, "line1", src.address!.line1, `address line 1 → ${src.address!.line1}`, ["Ramshah Path"]);
    fill(a, "line2", src.address!.line2, `address line 2 → ${src.address!.line2}`);
    fill(a, "city", src.address!.city, "city");
    fill(a, "region", src.address!.region, "region");
    fill(a, "postalCode", src.address!.postalCode, "postal code");
    fill(a, "country", src.address!.country, "country");
  }
  fill(data, "social", defaults.social, "social profiles → Facebook, TikTok");
  const comp = (data.company ??= {}) as Obj;
  fill(comp, "legalName", siteConfig.company.legalName, `registered name → ${siteConfig.company.legalName}`);
  fill(comp, "panNo", siteConfig.company.panNo, `PAN → ${siteConfig.company.panNo}`);
  fill(data, "certificates", defaults.certificates, "certificate photos → PAN certificate");
});

/* ── Homepage headline ── */
await update("page:home", (content) => {
  const hero = (content.sections as Obj[] | undefined)?.find((s) => s.kind === "homeHero");
  if (!hero) return;
  const d = hero.data as Obj;
  const next = homeDefaults().sections.find((s) => s.kind === "homeHero")!.data as Obj;
  if (d.titleLine1 === "Medical career counselling in Kathmandu") {
    fill(d, "titleLine1", next.titleLine1, `headline → ${next.titleLine1} ${next.titleLine2}`, ["Medical career counselling in Kathmandu"]);
    fill(d, "titleLine2", next.titleLine2, "headline line 2", ["MBBS, BDS & nursing"]);
  }
});

/* ── Country and programme titles ── */
const OLD_DESCRIPTIONS = [
  "MBBS and BDS in Bangladesh for Nepali students: English-medium programmes, eligibility, admission steps, the MEC eligibility letter and recognition.",
  "Pre-med plus a four-year MD in the Philippines for Nepali students: taught in English, NMAT entry, eligibility and MEC eligibility letter.",
  "Bachelor-level nursing for Nepali students: entry requirements, CEE (MECEE-BL), MEC eligibility letter, duration, countries and registration.",
];
const OLD_TITLES = ["MBBS in Bangladesh for Nepali Students", "Medicine in the Philippines for Nepali Students", "BSc Nursing for Nepali Students: Study Options"];

function updateRows(rows: Obj[], fresh: Obj[], what: string) {
  for (const row of rows) {
    const f = fresh.find((x) => x.slug === row.slug);
    if (!f) continue;
    fill(row, "seoTitle", f.seoTitle, `${what} ${row.slug}: title → ${f.seoTitle}`, OLD_TITLES);
    fill(row, "seoDescription", f.seoDescription, `${what} ${row.slug}: description`, OLD_DESCRIPTIONS);
    if (f.headline) fill(row, "headline", f.headline, `${what} ${row.slug}: heading line → ${f.headline}`);
  }
}

await update("settings:destinations", (content) => {
  const rows = ((content.data as Obj | undefined)?.countries ?? []) as Obj[];
  updateRows(rows, destinationsDefaults().data.countries as Obj[], "country");
});

await update("settings:programmes", (content) => {
  const rows = ((content.data as Obj | undefined)?.list ?? []) as Obj[];
  updateRows(rows, programmesDefaults().data.list as Obj[], "programme");
});

/* ── New blog articles ── */
await update("settings:blog", (content) => {
  const data = (content.data ??= {}) as Obj;
  const posts = (data.posts ??= []) as Obj[];
  const have = new Set(posts.map((p) => p.slug));
  for (const p of blogDefaults().data.posts as Obj[]) {
    if (have.has(p.slug)) continue;
    posts.unshift(p);
    changes.push(`blog post added → ${p.title}`);
  }
});

console.log(
  `\n${usingDatabase ? "Database" : ".data files"}: ${changes.length} change(s) ${dry ? "would be made (dry run, nothing written)" : "saved"}.` +
    (changes.length && !dry ? " Pages pick them up within a few seconds." : ""),
);
process.exit(0);

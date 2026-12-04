/**
 * Central business configuration.
 *
 * Every contact detail shown on the website comes from this file.
 * Anything left as `null` / empty is simply not rendered — never fill these
 * with guessed values.
 */

export type SocialPlatform = "facebook" | "instagram" | "youtube" | "tiktok" | "linkedin" | "x" | "other";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export type Address = {
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  postalCode?: string;
  country: string;
};

export type CompanyDetails = {
  /** Registered legal name, if different from the brand name */
  legalName: string | null;
  /** Company registration number */
  registrationNo: string | null;
  /** Authority the company is registered with, e.g. "Office of the Company Registrar, Nepal" */
  registeredWith: string | null;
  /** PAN / VAT number */
  panNo: string | null;
  /** Any government approval/licence for education consultancy services, as written on the certificate */
  consultancyApproval: string | null;
  establishedYear: string | null;
};

export const siteConfig = {
  name: "Cerebellum Education Network",
  shortName: "Cerebellum",
  tagline: "International Medical Education Consultancy",
  description:
    "Cerebellum Education Network is a trusted MBBS and nursing consultancy in Kathmandu, Nepal. We run CEE preparation classes and guide Nepali students and parents through studying medicine abroad, from counselling and university selection to applications, visas and pre-departure support.",

  /** Public URL, used for canonical links, sitemap and Open Graph. Set NEXT_PUBLIC_SITE_URL in production. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),

  /** Content revision date shown on legal pages and used in the sitemap. Update when content changes. */
  lastUpdated: "2026-12-04",

  contact: {
    phone: "+977 974-2823747" as string | null,
    // Dial format for tel: links
    phoneHref: "+9779742823747" as string | null,
    // International format without + or spaces
    whatsapp: "9779742823747" as string | null,
    email: "info.cerebellumedu@gmail.com" as string | null,
    // Inbox that receives Contact and Book Counselling form messages (not shown on the site). CONTACT_TO_EMAIL overrides it.
    enquiryInbox: "cerebellumeducation@gmail.com",
    address: {
      // As on the PAN certificate (Ward No. 28, New Plaza) and the Google Maps listing (Ramshah Path).
      line1: "Ramshah Path, New Plaza",
      line2: "Kathmandu Metropolitan City, Ward No. 28",
      city: "Kathmandu",
      region: "Bagmati Province",
      postalCode: "44600",
      country: "Nepal",
    } as Address | null,
    officeHours: ["Sunday – Friday: 9:00 AM – 6:00 PM"] as string[] | null,
    // Google Maps "Embed a map" src for the office listing; the pin's coordinates (!2d/!3d) also feed the schema geo.
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1766.2!2d85.3219931!3d27.7011323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19002ba24213%3A0x606331877b024faa!2sCerebellum%20Education%20Network%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1764850000000!5m2!1sen!2snp" as string | null,
    // Google Maps share link for "Get directions" (Cerebellum Education Network Pvt. Ltd. listing)
    mapLink: "https://maps.app.goo.gl/sPixgT7rxmSkH5AU6" as string | null,
  },

  social: [
    { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/p/Cerebellum-Education-Network-61572252481995/" },
    { platform: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@cerebellumeducation" },
  ] as SocialLink[],

  // Company details exactly as on official certificates (PAN certificate, Inland Revenue Office Putalisadak).
  // TODO(owner): company registration number (Office of the Company Registrar) and MoEST consultancy permission.
  company: {
    legalName: "Cerebellum Education Network Pvt. Ltd.",
    registrationNo: null,
    registeredWith: null,
    panNo: "621250963",
    consultancyApproval: null,
    establishedYear: null,
  } as CompanyDetails,

  /** Photos of official certificates, shown on the "Why trust Cerebellum" and About pages. */
  certificates: [
    {
      title: "PAN registration certificate (Inland Revenue Department, Government of Nepal)",
      image: { src: "/images/certificates/pan-certificate.jpg", alt: "PAN registration certificate of Cerebellum Education Network Pvt. Ltd., issued by the Inland Revenue Office, Putalisadak" },
    },
  ] as { title: string; image: { src: string; alt: string } }[],
};

/**
 * Verified achievement figures shown on the homepage (stat cards and trust
 * section). Add ONLY numbers you can prove with records, e.g.
 *   { value: "350+", label: "Students guided", note: "since 2019" },
 *   { value: "120+", label: "Students now studying abroad", note: "across 5 countries" },
 * While empty, the homepage shows figures derived from the site's own content.
 */
export const achievements: { value: string; label: string; note?: string }[] = [];

export const hasContactChannel =
  Boolean(siteConfig.contact.phone) ||
  Boolean(siteConfig.contact.whatsapp) ||
  Boolean(siteConfig.contact.email) ||
  Boolean(siteConfig.contact.address);

export const hasCompanyDetails = Object.values(siteConfig.company).some(Boolean);

export function phoneLink() {
  const { phone, phoneHref } = siteConfig.contact;
  return phone && phoneHref ? { label: phone, href: `tel:${phoneHref}` } : null;
}

export function whatsappLink(message?: string) {
  if (!siteConfig.contact.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${siteConfig.contact.whatsapp}${text}`;
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Container, Section as Band } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CheckList } from "@/components/ui/check-list";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { getSiteSettings, getTeam, phoneLinkFrom, whatsappLinkFrom } from "@/cms/content";
import { memberAnchor } from "@/data/team";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Trusted Educational Consultancy in Nepal | Cerebellum",
  description:
    "Why families trust Cerebellum, an MBBS and nursing consultancy in Kathmandu: our office, team, how we handle fees, and how to verify any consultancy.",
  path: "/why-trust-cerebellum",
  absoluteTitle: true,
});

const promises = [
  "Tuition and hostel fees are paid directly to the university's own account, and you keep the university's receipt.",
  "Our own service charge, if any, is explained in writing before you commit.",
  "No false guarantees: we never promise guaranteed admission, a visa or a licence.",
  "We check eligibility against the MEC eligibility letter rules and CEE (MECEE-BL) before recommending any country.",
  "Information on this website is checked against official sources, which are linked on each country page.",
  "Parents are welcome in every conversation, and you get a written checklist and timeline.",
];

const verifySteps = [
  "Visit the office in person and check that the name on the signboard matches the website and Google Maps.",
  "Ask to see the company registration certificate and the PAN/VAT certificate.",
  "Ask for the permission to run an educational consultancy issued under the Ministry of Education, Science and Technology (MoEST).",
  "Check that the phone number and address are the same everywhere the consultancy appears.",
  "Read Google reviews over a long period, and ask to speak to a student or parent who has already been placed.",
];

const faqs = [
  {
    question: "How do I know Cerebellum is a genuine consultancy?",
    answer:
      "Visit our office at Ramshah Path, New Plaza (Ward No. 28), Kathmandu, meet the counsellors, and ask to see our registration documents. We are happy to show them. Our phone number, address and name are the same on this website, Google Maps and our social media.",
  },
  {
    question: "Do I pay tuition fees to Cerebellum?",
    answer: "No. University tuition and hostel fees are paid directly to the university, and you receive the university's own receipt.",
  },
  {
    question: "Can Cerebellum guarantee admission?",
    answer:
      "No honest consultancy can. Admission depends on your marks, the MEC eligibility letter, the university's decision and the visa. We help you prepare the strongest, complete application and tell you plainly where the risks are.",
  },
  {
    question: "Can I talk to students you have helped?",
    answer: "Yes. Ask your counsellor, and we will connect you with students or parents who have agreed to share their experience.",
  },
  {
    question: "Is counselling free?",
    answer: "Yes, your first consultation is free, in person, online or by phone.",
  },
];

/** Trust proof for "trusted consultancy in Nepal". Registration details appear once entered in Admin → Contact details & company. */
export default async function WhyTrustPage() {
  const [{ contact, company, hasCompanyDetails, certificates }, team] = await Promise.all([getSiteSettings(), getTeam()]);
  const phone = phoneLinkFrom(contact);
  const wa = whatsappLinkFrom(contact, "Hello, I would like to visit your office / book free counselling.");
  const registration = (
    [
      ["Registered name", company.legalName],
      ["Registration number", company.registrationNo],
      ["Registered with", company.registeredWith],
      ["PAN / VAT", company.panNo],
      ["Consultancy approval", company.consultancyApproval],
      ["Established", company.establishedYear],
    ] as const
  ).filter(([, v]) => v);
  const address = contact.address ? [contact.address.line1, contact.address.line2, contact.address.city, contact.address.country].filter(Boolean).join(", ") : null;

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        title={
          <>
            Why Families <span className="text-brand-gradient">Trust Cerebellum</span>
          </>
        }
        description="Cerebellum Education Network is an MBBS and nursing consultancy in Kathmandu, Nepal. Before you trust any consultancy with your child's medical career, you should be able to check who they are, where they are and how they handle your money. Here is everything you need to check us."
        crumbs={[{ label: "Why trust Cerebellum", href: "/why-trust-cerebellum" }]}
        image={{ src: "/images/why-parents.jpg", alt: "Parents and a student in a counselling meeting about MBBS abroad" }}
      />

      <Band>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="Our office and contact details" description="Same name, address and phone number on this website, Google Maps and social media." />
            <ul className="mt-8 space-y-4 text-ink">
              {address && (
                <li className="flex gap-3">
                  <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span>
                    {address}
                    {contact.mapLink && (
                      <>
                        {" · "}
                        <a href={contact.mapLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                          Get directions
                        </a>
                      </>
                    )}
                  </span>
                </li>
              )}
              {phone && (
                <li className="flex gap-3">
                  <Phone aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                  <a href={phone.href} className="font-semibold text-navy hover:text-primary">
                    {phone.label}
                  </a>
                </li>
              )}
              {contact.email && (
                <li className="flex gap-3">
                  <Mail aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                  <a href={`mailto:${contact.email}`} className="font-semibold break-all text-navy hover:text-primary">
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.officeHours?.map((h) => (
                <li key={h} className="flex gap-3">
                  <Clock aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title="Registration" description={company.legalName ? `${company.legalName} is a private limited company in Kathmandu, registered for tax as an educational consultancy.` : undefined} />
            {hasCompanyDetails ? (
              <dl className="mt-8 grid gap-x-10 gap-y-5 rounded-[2rem] border border-line p-8 sm:grid-cols-2">
                {registration.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-bold tracking-wider text-ink-soft uppercase">{k}</dt>
                    <dd className="mt-1 font-semibold text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-8 rounded-[2rem] border border-line p-8 text-ink">
                Ask to see our registration and consultancy permission certificates when you visit the office, or ask your counsellor for copies on WhatsApp.
              </p>
            )}
            {certificates.length > 0 && (
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {certificates.map((c) => (
                  <li key={c.image.src}>
                    <figure className="overflow-hidden rounded-2xl border border-line bg-white">
                      <a href={c.image.src} target="_blank" rel="noopener noreferrer" className="block">
                        <Image src={c.image.src} alt={c.image.alt} width={600} height={800} sizes="(min-width: 1024px) 20vw, 50vw" className="h-auto w-full" />
                      </a>
                      <figcaption className="p-3 text-sm text-ink-soft">{c.title}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Container>
      </Band>

      <Band tone="muted">
        <Container className="max-w-4xl">
          <SectionHeading title="How we work with families" />
          <CheckList items={promises} className="mt-8" />
        </Container>
      </Band>

      {team.length > 0 && (
        <Band>
          <Container>
            <SectionHeading title="The counsellors you will meet" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((m) => (
                <li key={m.name}>
                  <Link href={`/about#${memberAnchor(m.name)}`} className="block h-full rounded-2xl border border-line p-6 hover:border-primary">
                    <span className="block text-lg font-extrabold text-navy">{m.name}</span>
                    {m.role && <span className="mt-1 block text-sm text-ink-soft">{m.role}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Band>
      )}

      <Band tone={team.length > 0 ? "muted" : "white"}>
        <Container className="max-w-4xl">
          <SectionHeading
            title="How to check if any consultancy is registered in Nepal"
            description="Use these steps with us, and with any other consultancy you are considering."
          />
          <ol className="mt-8 space-y-3">
            {verifySteps.map((s, i) => (
              <li key={s} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="font-display text-2xl font-bold text-primary">{i + 1}</span>
                <span className="text-ink">{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-ink">
            More on this in our guide:{" "}
            <Link href="/mbbs-abroad-consultancy-nepal" className="font-semibold text-primary hover:underline">
              how to choose the best MBBS consultancy in Nepal
            </Link>
            .
          </p>
        </Container>
      </Band>

      <Band>
        <Container className="max-w-4xl">
          <SectionHeading title="Questions parents ask about trusting a consultancy" />
          <Accordion items={faqs} defaultOpen={null} className="mt-8" />
        </Container>
      </Band>

      <Band tone="navy">
        <Container className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Visit us or book a free counselling session</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/book-counselling" variant="secondary" size="lg">
              Book free counselling
            </ButtonLink>
            {phone && (
              <ButtonLink href={phone.href} variant="outline-light" size="lg">
                <Phone aria-hidden className="size-4" /> {phone.label}
              </ButtonLink>
            )}
            {wa && (
              <ButtonLink href={wa} external variant="outline-light" size="lg">
                WhatsApp us
              </ButtonLink>
            )}
          </div>
        </Container>
      </Band>
    </>
  );
}

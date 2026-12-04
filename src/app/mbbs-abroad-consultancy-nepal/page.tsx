import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Container, Section as Band } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CheckList } from "@/components/ui/check-list";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { getSiteSettings, phoneLinkFrom, whatsappLinkFrom } from "@/cms/content";
import { getDestinations } from "@/cms/destinations";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

const UPDATED = "2026-12-04";

export const metadata = pageMetadata({
  title: "Best MBBS Consultancy in Nepal: How to Choose (2026)",
  description:
    "How to choose the best MBBS consultancy in Nepal: a checklist for parents, red flags, how to verify registration, and questions to ask before you pay.",
  path: "/mbbs-abroad-consultancy-nepal",
  absoluteTitle: true,
});

const checklist = [
  "The consultancy is a registered company in Nepal and can show its registration, PAN and education consultancy permission certificates when you ask.",
  "It has a real office you can visit, with the same name, address and phone number on its website, Google Maps and social media.",
  "Counsellors explain the MEC eligibility letter and CEE (MECEE-BL) rules before talking about universities.",
  "It names the universities it works with, and you can check each one on the university's own website and the country's official lists.",
  "Fees are written down: the university's tuition, hostel and other charges, and separately the consultancy's own service charge.",
  "Tuition is paid directly to the university's account, not into a personal account.",
  "It tells you honestly when a country or university is not a good fit for your marks, budget or career plans.",
  "Parents are included in every conversation, and you get a written checklist and timeline.",
];

const redFlags = [
  "\"Guaranteed admission\" or \"guaranteed licence\" promises.",
  "Pressure to pay a deposit the same day to \"hold a seat\".",
  "Tuition or hostel fees asked for in cash or into a personal bank account.",
  "No clear answer about the MEC eligibility letter, or advice to skip it.",
  "Universities that do not appear on the country's official lists, or that you cannot find on their own website.",
  "No office address, or a different name and phone number on different platforms.",
  "Reviews that all appeared in the same week, or none at all.",
];

const questions = [
  "Which universities do you work with, and since when?",
  "Can I speak to a student or parent you placed there?",
  "What exactly is included in your service fee, and what is not?",
  "Who pays the university, and how? Will I get the university's own receipt?",
  "What happens if my visa is refused or I don't get the MEC eligibility letter?",
  "Is this degree recognised for the Nepal Medical Council (NMC) licensing exam when I return?",
];

const faqs = [
  {
    question: "How do I choose the best MBBS consultancy in Nepal?",
    answer:
      "Visit the office, ask to see the company registration, PAN and education consultancy permission, check that fees are written down and paid directly to the university, and ask to speak to students already placed. A good consultancy explains the MEC eligibility letter and CEE rules first and never guarantees admission or a licence.",
  },
  {
    question: "How can I check if a consultancy is registered in Nepal?",
    answer:
      "Ask for copies of the company registration certificate, PAN/VAT certificate and the permission to run an educational consultancy issued under the Ministry of Education, Science and Technology. Check that the name and address on the certificates match the office and the website.",
  },
  {
    question: "Do I need the MEC eligibility letter before studying MBBS abroad?",
    answer:
      "Yes. Nepali students who want to study MBBS, BDS or other medical degrees abroad and practise in Nepal need the Medical Education Commission (MEC) eligibility letter. Rules change, so always confirm the current requirements on the MEC's official website before applying.",
  },
  {
    question: "Which country is best for MBBS for Nepali students?",
    answer:
      "It depends on your CEE score, budget and long-term plans. Bangladesh is popular for its English-medium MBBS and a syllabus close to Nepal's, while the Philippines offers an American-style pre-med plus MD route. A counsellor should compare options against your own situation, not push one country.",
  },
  {
    question: "Should a consultancy charge a fee?",
    answer:
      "Many consultancies charge a service fee or are paid by universities. Either is acceptable if it is disclosed in writing. What matters is that the university's tuition is paid directly to the university and you receive its official receipt.",
  },
  {
    question: "Is the first counselling session at Cerebellum free?",
    answer: "Yes. Your first consultation is free, in person at our Kathmandu office, online or by phone, and parents are welcome to join.",
  },
];

/** "How to choose the best MBBS consultancy in Nepal": the page for the broad consultancy keywords. */
export default async function MbbsConsultancyGuidePage() {
  const [{ contact }, destinations] = await Promise.all([getSiteSettings(), getDestinations()]);
  const phone = phoneLinkFrom(contact);
  const wa = whatsappLinkFrom(contact, "Hello, I would like free counselling about MBBS abroad.");
  const featured = destinations.filter((d) => ["bangladesh", "philippines"].includes(d.slug));
  const others = destinations.filter((d) => !["bangladesh", "philippines"].includes(d.slug));

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        title={
          <>
            How to Choose the <span className="text-brand-gradient">Best MBBS Consultancy</span> in Nepal
          </>
        }
        description={
          <>
            Choosing an MBBS abroad consultancy in Nepal is one of the biggest decisions a family makes. This guide from Cerebellum Education Network, an
            MBBS and nursing consultancy in Kathmandu, gives parents and students a checklist, the red flags to avoid and the questions to ask before paying
            anyone. <span className="mt-3 block text-sm text-ink-soft">Last updated: <time dateTime={UPDATED}>4 December 2026</time></span>
          </>
        }
        crumbs={[{ label: "MBBS abroad consultancy in Nepal", href: "/mbbs-abroad-consultancy-nepal" }]}
        image={{ src: "/images/why-counselling.jpg", alt: "Student and parent in an MBBS abroad counselling session" }}
      />

      <Band>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="Checklist: what the best MBBS consultancy in Nepal should offer" />
            <CheckList items={checklist} className="mt-8" />
          </div>
          <div>
            <SectionHeading title="Red flags of a fake MBBS consultancy" />
            <ul className="mt-8 space-y-3">
              {redFlags.map((f) => (
                <li key={f} className="rounded-2xl border border-line bg-white px-5 py-4 text-ink">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Band>

      <Band tone="muted">
        <Container>
          <SectionHeading title="Questions to ask any consultancy before you pay" description="Write the answers down and compare at least two consultancies." />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {questions.map((q, i) => (
              <li key={q} className="flex gap-4 rounded-2xl bg-white p-5 shadow-soft">
                <span className="font-display text-2xl font-bold text-primary">{i + 1}</span>
                <span className="text-ink">{q}</span>
              </li>
            ))}
          </ol>
        </Container>
      </Band>

      {destinations.length > 0 && (
        <Band>
          <Container>
            <SectionHeading
              title="MBBS abroad destinations we advise on"
              description="Each country page covers eligibility, admission steps, costs, the MEC eligibility letter and recognition for Nepali students."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {featured.map((d) => (
                <li key={d.slug}>
                  <Link href={`/destinations/${d.slug}`} className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-line p-6 hover:border-primary">
                    <span>
                      <span className="block text-lg font-extrabold text-navy">
                        {d.slug === "bangladesh" ? "MBBS in Bangladesh consultancy" : "MBBS/MD in the Philippines consultancy"}
                      </span>
                      <span className="mt-1 block text-sm text-ink-soft">{d.tagline}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            {others.length > 0 && (
              <p className="mt-6 text-ink">
                Also:{" "}
                {others.map((d, i) => (
                  <span key={d.slug}>
                    {i > 0 && ", "}
                    <Link href={`/destinations/${d.slug}`} className="font-semibold text-primary hover:underline">
                      MBBS in {d.name}
                    </Link>
                  </span>
                ))}
                . Studying nursing? See our <Link href="/programs/nursing" className="font-semibold text-primary hover:underline">nursing consultancy for BSc Nursing abroad</Link>.
              </p>
            )}
          </Container>
        </Band>
      )}

      <Band tone="muted">
        <Container className="max-w-4xl">
          <SectionHeading title="Why families choose Cerebellum as their MBBS consultancy" />
          <CheckList
            className="mt-8"
            items={[
              "One counsellor follows your case from the first meeting until you reach campus.",
              "We start with CEE (MECEE-BL) and the MEC eligibility letter, so you don't plan around a country you can't use.",
              "Tuition is paid directly to the university, and you get a written checklist and timeline.",
              "We tell you honestly when an option is not right for you, and never promise guaranteed admission.",
              "We also run CEE preparation classes at our Kathmandu office.",
            ]}
          />
          <p className="mt-8 text-ink">
            Want to check us first? Read <Link href="/why-trust-cerebellum" className="font-semibold text-primary hover:underline">why families trust Cerebellum</Link>, or
            meet the team on our <Link href="/about" className="font-semibold text-primary hover:underline">About page</Link>.
          </p>
        </Container>
      </Band>

      <Band>
        <Container className="max-w-4xl">
          <SectionHeading title="MBBS consultancy in Nepal: frequently asked questions" />
          <Accordion items={faqs} defaultOpen={null} className="mt-8" />
        </Container>
      </Band>

      <Band tone="navy">
        <Container className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Talk to an MBBS counsellor in Kathmandu</h2>
          <p className="mx-auto mt-4 max-w-2xl">Your first consultation is free. Parents are welcome, in person, online or by phone.</p>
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

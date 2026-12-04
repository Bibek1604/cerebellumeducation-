import { Container, Section as Band } from "@/components/ui/container";
import { StoriesBrowser } from "@/components/testimonials/stories-browser";
import { StoriesEmpty } from "@/components/testimonials/stories-empty";
import { GenericSection, HeroSection } from "@/components/cms/sections";
import { getPage, hasImage, sectionsOf } from "@/cms/content";
import { publishedStories, storiesOf } from "@/cms/stories";
import { getDestinations } from "@/cms/destinations";
import type { Testimonial } from "@/types/content";
import { pageMetadata } from "@/lib/seo";

/** Hidden from search engines while the page is still empty. */
export async function generateMetadata() {
  const hasContent = storiesOf(await getPage("page:success-stories")).length > 0;
  return pageMetadata({
    title: "Student Success Stories",
    description:
      "Stories from students who studied medicine abroad with guidance from Cerebellum Education Network, shared in their own words with permission.",
    path: "/success-stories",
    noIndex: !hasContent,
  });
}

/** Content: Admin → Pages → Success Stories. Only stories marked "permission on file" are shown. */
export default async function SuccessStoriesPage() {
  const [page, destinations] = await Promise.all([getPage("page:success-stories"), getDestinations()]);
  const sections = sectionsOf(page);
  return (
    <>
      {sections.map((s, i) => {
        if (s.kind === "hero") return <HeroSection key={s.id} section={s} href="/success-stories" />;
        if (s.kind !== "storyList") return <GenericSection key={s.id} section={s} prevWhite={i > 0} />;
        const stories: Testimonial[] = publishedStories(s).map((r) => ({
            id: r._id,
            studentName: r.studentName,
            destination: r.destination,
            university: r.university,
            programme: r.programme,
            admissionYear: r.admissionYear,
            quote: r.quote,
            photo: hasImage(r.photo) ? { src: r.photo.src, alt: r.photo.alt || r.studentName } : undefined,
            videoUrl: r.videoUrl || undefined,
            consentOnFile: true,
          }));
        return (
          <Band key={s.id}>
            <Container>
              {stories.length > 0 ? (
                <>
                <h2 className="mb-10 text-3xl font-extrabold sm:text-4xl">Nepali students studying medicine abroad, in their own words</h2>
                <StoriesBrowser testimonials={stories} destinations={destinations.map((d) => ({ slug: d.slug, name: d.name }))} />
                </>
              ) : (
                <div className="mx-auto max-w-3xl">
                  <StoriesEmpty />
                </div>
              )}
            </Container>
          </Band>
        );
      })}
    </>
  );
}

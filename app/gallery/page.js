import Gallery from "@/components/Gallery";
import { CTA, PageHero, Section, Title } from "@/components/ui";
export const metadata = { title: "Gallery" };
export default function Page() {
  return (
    <>
      <PageHero title="Gallery" text="Fields, harvests and market mornings." image="1464226184884-fa280b87c399" />
      <Section><Title eyebrow="Moments" title="Tap a photo to enlarge" /><div className="mt-12"><Gallery /></div></Section>
      <CTA />
    </>
  );
}

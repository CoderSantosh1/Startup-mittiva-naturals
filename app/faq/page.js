import Faq from "@/components/Faq";
import { CTA, PageHero, Section, Title } from "@/components/ui";
export const metadata = { title: "FAQ" };
export default function Page() {
  return (
    <>
      <PageHero title="FAQ" text="Quick answers to common questions." image="1540420773420-3366772f4999" />
      <Section><Title eyebrow="Help" title="Good to know" /><div className="mt-12"><Faq /></div></Section>
      <CTA title="Still have a question?" />
    </>
  );
}

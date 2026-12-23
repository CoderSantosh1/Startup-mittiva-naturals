import { CTA, PageHero, Section, Title } from "@/components/ui";
import { ServiceGrid, Steps } from "@/components/sections";
export const metadata = { title: "Services" };
export default function Page() {
  return (
    <>
      <PageHero title="Our Services" text="Help for growers and households." image="1625246333195-78d9c38ad449" />
      <Section><Title eyebrow="Services" title="How we can help" /><ServiceGrid /></Section>
      <Section className="bg-sand"><Title eyebrow="Process" title="How we work" /><Steps /></Section>
      <div className="pt-16"><CTA /></div>
    </>
  );
}

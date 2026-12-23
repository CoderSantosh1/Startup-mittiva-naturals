import { CTA, PageHero, Section, Title } from "@/components/ui";
import { Split, Steps } from "@/components/sections";
export const metadata = { title: "Our Process" };
export default function Page() {
  return (
    <>
      <PageHero title="Our Process" text="Slow where it matters, quick where freshness counts." image="1574943320219-553eb213f72d" />
      <Section><Title eyebrow="Step by step" title="Seed to plate" /><Steps /></Section>
      <Section className="bg-sand"><Split eyebrow="Harvest day" title="Picked in the morning" image="1488459716781-31db52582fe9" text="Harvest starts early, while leaves are cool. Produce is sorted by hand and packed the same day." points={["Hand sorted", "No ripening agents", "Returnable crates", "Farm-named labels"]} /></Section>
      <div className="pt-16"><CTA /></div>
    </>
  );
}

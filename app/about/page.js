import { Button, CTA, PageHero, Section, Title } from "@/components/ui";
import { Split, Stats, TeamGrid } from "@/components/sections";
export const metadata = { title: "About" };
export default function Page() {
  return (
    <>
      <PageHero title="About Mittiva" text="Mitti means soil. It is where everything we do begins." image="1500382017468-9049fed747ef" />
      <Section><Split eyebrow="Our story" title="From one tired field" image="1416879595882-3373a0480b5b" text="Years of heavy inputs had left the ground hard and pale. Compost, patience and neighbours who shared what they knew brought it back." points={["Founded by growers", "Field-tested methods", "Transparent sourcing", "Community learning"]}><Button href="/process">See our process</Button></Split></Section>
      <Stats />
      <Section><Split flip eyebrow="Our mission" title="Healthy soil, fair income, honest food" image="1625246333195-78d9c38ad449" text="We want farming to leave land richer than it found it, and to pay the people who do it properly." points={["Restore soil", "Save water", "Pay fairly", "Waste less"]} /></Section>
      <Section className="bg-sand"><Title eyebrow="People" title="Meet the team" /><TeamGrid /></Section>
      <div className="pt-16"><CTA /></div>
    </>
  );
}

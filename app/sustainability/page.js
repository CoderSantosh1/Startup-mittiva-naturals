import { CTA, PageHero, Section, Title } from "@/components/ui";
import { Features, Split, Stats } from "@/components/sections";
export const metadata = { title: "Sustainability" };
export default function Page() {
  return (
    <>
      <PageHero title="Sustainability" text="Leaving land, water and people better off." image="1466692476868-aef1dfb1e735" />
      <Section><Title eyebrow="Our commitments" title="What we work on" /><Features items={[["💧", "Water", "Drip irrigation, mulch and rain harvesting."], ["🌍", "Soil carbon", "Cover crops and less tillage."], ["♻️", "Packaging", "Returnable crates and paper wraps."], ["🦋", "Biodiversity", "Hedgerows and flowering strips."], ["☀️", "Energy", "Solar pumps where they make sense."], ["👩‍🌾", "Livelihoods", "Training and steady demand."]]} /></Section>
      <Stats />
      <Section><Split eyebrow="Zero waste" title="Nothing good goes to the bin" image="1542838132-92c53300491e" text="Odd-shaped produce goes into value boxes and trimmings go back to compost." points={["Value boxes", "On-farm compost", "Crate returns", "Food donations"]} /></Section>
      <CTA />
    </>
  );
}

import { CTA, PageHero, Section, Title } from "@/components/ui";
import { TeamGrid } from "@/components/sections";
export const metadata = { title: "Team" };
export default function Page() {
  return (
    <>
      <PageHero title="Our Team" text="Growers, scientists and packers working as one." image="1574943320219-553eb213f72d" />
      <Section><Title eyebrow="People" title="Hands behind the harvest" /><TeamGrid /></Section>
      <CTA title="Want to work with us?" text="Write to us about roles on farms and in our packing shed." />
    </>
  );
}

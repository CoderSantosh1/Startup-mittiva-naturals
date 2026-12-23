import { CTA, PageHero, Section, Title } from "@/components/ui";
import { PostGrid } from "@/components/sections";
export const metadata = { title: "Journal" };
export default function Page() {
  return (
    <>
      <PageHero title="Field Journal" text="Practical notes on soil, water and food." image="1592982537447-7440770cbfc9" />
      <Section><Title eyebrow="Latest" title="Read and try" /><PostGrid /></Section>
      <CTA />
    </>
  );
}

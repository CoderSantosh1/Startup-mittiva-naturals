import { CTA, PageHero, Section, Title } from "@/components/ui";
import { ProductGrid } from "@/components/sections";
export const metadata = { title: "Products" };
export default function Page() {
  return (
    <>
      <PageHero title="Our Products" text="Demo prices shown. Availability follows the season." image="1542838132-92c53300491e" />
      <Section><Title eyebrow="Pantry and produce" title="Grown with care" /><ProductGrid /></Section>
      <CTA />
    </>
  );
}

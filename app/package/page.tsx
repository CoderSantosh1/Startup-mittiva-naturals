import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import FaqAccordionSection from "@/components/sections/FAQ/FaqAccordionSection";
import PackageListSection from "@/components/sections/Package/PackageListSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmPackagePageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><PackageListSection data={sections.PricingPackages.variants.PricingPackages} /></Section>
      <Section className="bg-sand"><FaqAccordionSection data={sections.FAQ.variants.OrganicFarmFAQ1} /></Section>
    </>
  );
}

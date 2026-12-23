import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import PolicyContentSection from "@/components/sections/Legal/PolicyContentSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmPrivacyPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><PolicyContentSection data={sections.LegalContent.variants.OrganicFarmPrivacyContent1} /></Section>
    </>
  );
}

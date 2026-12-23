import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import TeamsGridSection from "@/components/sections/Team/TeamsGridSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmTeamsPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><TeamsGridSection data={sections.TeamMembers.variants.TeamGrid} title={sections.TeamMembers.variants.TeamGrid.ui.pageTitle} /></Section>
      <CtaBanner data={sections.TeamCta.variants.CtaBanner} />
    </>
  );
}

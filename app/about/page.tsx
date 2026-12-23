import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import AboutStorySection from "@/components/sections/About/AboutStorySection";
import StatsSection from "@/components/sections/Stats/StatsSection";
import TeamsGridSection from "@/components/sections/Team/TeamsGridSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmAboutPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><AboutStorySection data={sections.AboutStory.variants.OrganicFarmAboutStory1} /></Section>
      <StatsSection data={sections.Stats.variants.Stats} />
      <Section><AboutStorySection flip data={sections.AboutStory.variants.OrganicFarmMission1} /></Section>
      <Section className="bg-sand"><TeamsGridSection data={sections.TeamMembers.variants.TeamGrid} /></Section>
      <div className="pt-16"><CtaBanner data={sections.CtaBanner.variants.CtaBanner} /></div>
    </>
  );
}

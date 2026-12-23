import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import AboutStorySection from "@/components/sections/About/AboutStorySection";
import StatsSection from "@/components/sections/Stats/StatsSection";
import MissionPillarsSection from "@/components/sections/About/MissionPillarsSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmSustainabilityPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><MissionPillarsSection data={sections.MissionPillars.variants.OrganicFarmMissionPillars1} /></Section>
      <StatsSection data={sections.Stats.variants.Stats} />
      <Section><AboutStorySection data={sections.AboutStory.variants.OrganicFarmZeroWaste1} /></Section>
      <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
    </>
  );
}

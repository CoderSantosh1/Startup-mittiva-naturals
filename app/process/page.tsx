import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import AboutStorySection from "@/components/sections/About/AboutStorySection";
import WorkProcessSection from "@/components/sections/About/WorkProcessSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmProcessPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><WorkProcessSection data={sections.WorkProcess.variants.WorkProcessSection} page="process" /></Section>
      <Section className="bg-sand"><AboutStorySection data={sections.AboutStory.variants.OrganicFarmHarvest1} /></Section>
      <div className="pt-16"><CtaBanner data={sections.CtaBanner.variants.CtaBanner} /></div>
    </>
  );
}

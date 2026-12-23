import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import WorkProcessSection from "@/components/sections/About/WorkProcessSection";
import ServicesGridSection from "@/components/sections/Services/ServicesGridSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmServicesPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><ServicesGridSection data={sections.ServiceListing.variants.OrganicFarmServiceListing1} /></Section>
      <Section className="bg-sand"><WorkProcessSection data={sections.WorkProcess.variants.WorkProcessSection} page="services" /></Section>
      <div className="pt-16"><CtaBanner data={sections.CtaBanner.variants.CtaBanner} /></div>
    </>
  );
}

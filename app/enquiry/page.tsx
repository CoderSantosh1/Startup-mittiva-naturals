import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import EnquiryFormSection from "@/components/sections/Enquiry/EnquiryFormSection";
import Reveal from "@/components/ui/Reveal";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmEnquiryPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><Reveal from="zoom" className="mx-auto max-w-3xl"><EnquiryFormSection withTopic data={sections.EnquiryFormSection.variants.OrganicFarmEnquiryForm1} /></Reveal></Section>
    </>
  );
}

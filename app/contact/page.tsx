import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import EnquiryFormSection from "@/components/sections/Enquiry/EnquiryFormSection";
import Reveal from "@/components/ui/Reveal";
import ContactInfoSection from "@/components/sections/Contact/ContactInfoSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmContactPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <ContactInfoSection data={sections.ContactDetails.variants.OrganicFarmContactDetails1} />
          <Reveal from="right"><EnquiryFormSection data={sections.EnquiryFormSection.variants.OrganicFarmEnquiryForm1} /></Reveal>
        </div>
      </Section>
    </>
  );
}

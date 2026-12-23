import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import TestimonialGridSection from "@/components/sections/Testimonials/TestimonialGridSection";
import TestimonialSliderSection from "@/components/sections/Testimonials/TestimonialSliderSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmTestimonialPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><TestimonialSliderSection data={sections.Testimonial.variants.OrganicFarmTestimonial1} /></Section>
      <Section className="bg-sand"><TestimonialGridSection data={sections.Testimonial.variants.OrganicFarmTestimonial1} /></Section>
      <div className="pt-16"><CtaBanner data={sections.CtaBanner.variants.CtaBanner} /></div>
    </>
  );
}

import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import FaqAccordionSection from "@/components/sections/FAQ/FaqAccordionSection";
import Title from "@/components/ui/Title";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmFaqPageBanner1;
const faq = sections.FAQ.variants.OrganicFarmFAQ1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section>
        <Title eyebrow={faq.ui.subtitle} title={faq.ui.title} />
        <div className="mt-12"><FaqAccordionSection data={faq} /></div>
      </Section>
      <CtaBanner data={{ ...sections.CtaBanner.variants.CtaBanner, title: faq.ui.ctaTitle }} />
    </>
  );
}

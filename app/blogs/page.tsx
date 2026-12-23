import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import BlogListSection from "@/components/sections/Blog/BlogListSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmBlogPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><BlogListSection data={sections.BlogListing.variants.OrganicFarmBlogListing1} /></Section>
      <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
    </>
  );
}

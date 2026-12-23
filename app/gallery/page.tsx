import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import Section from "@/components/ui/Section";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import GalleryGridSection from "@/components/sections/Gallery/GalleryGridSection";

const sections = data.categories.Organicfarm.sections;
const banner = sections.PageBanner.variants.OrganicFarmGalleryPageBanner1;

export const metadata: Metadata = { title: banner.metaTitle };

export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Section><GalleryGridSection data={sections.GalleryCollection.variants.OrganicFarmGalleryCollection1} /></Section>
      <CtaBanner data={sections.CtaBanner.variants.CtaBanner} />
    </>
  );
}

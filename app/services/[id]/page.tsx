import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import WorkProcessSection from "@/components/sections/About/WorkProcessSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import ServiceDetailContentSection from "@/components/sections/Services/ServiceDetailContentSection";
import Section from "@/components/ui/Section";

const sections = data.categories.Organicfarm.sections;
const listing = sections.ServiceListing.variants.OrganicFarmServiceListing1;
type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => listing.services.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: listing.services.find((x) => x.id === id)?.title };
}

export default async function ServiceDetail({ params }: Props) {
  const { id } = await params;
  const service = listing.services.find((x) => x.id === id);
  if (!service) notFound();
  const base = sections.PageBanner.variants.OrganicFarmServicesPageBanner1;
  const banner = { ...base, title: service.title, description: service.desc, backgroundImage: service.image, breadcrumbs: [base.breadcrumbs[0], { label: `${base.metaTitle} / ${service.title}` }] };
  return (
    <>
      <PageBanner data={banner} />
      <Section><ServiceDetailContentSection service={service} listing={listing} data={sections.ServiceDetailSettings.variants.ServiceDetailContentSection} /></Section>
      <Section className="bg-sand"><WorkProcessSection data={sections.WorkProcess.variants.WorkProcessSection} page="serviceDetail" /></Section>
      <div className="pt-16"><CtaBanner data={sections.CtaBanner.variants.CtaBanner} /></div>
    </>
  );
}

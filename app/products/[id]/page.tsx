import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import AboutStorySection from "@/components/sections/About/AboutStorySection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import ProductGridSection from "@/components/sections/Products/ProductGridSection";
import Section from "@/components/ui/Section";

const sections = data.categories.Organicfarm.sections;
const catalog = sections.ProductCatalog.variants.OrganicFarmProductCatalog1;
type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => catalog.products.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: catalog.products.find((x) => x.id === id)?.title };
}

export default async function ProductDetail({ params }: Props) {
  const { id } = await params;
  const product = catalog.products.find((x) => x.id === id);
  if (!product) notFound();
  const base = sections.PageBanner.variants.OrganicFarmProductsPageBanner1;
  const banner = { ...base, title: product.title, description: product.desc, backgroundImage: product.image, breadcrumbs: [base.breadcrumbs[0], { label: `${base.metaTitle} / ${product.title}` }] };
  const story = { tagline: product.price, title: product.title, description: `${product.desc} ${catalog.ui.descriptionSuffix}`, image: product.image, points: product.notes, ctaText: catalog.ui.enquireText, ctaUrl: catalog.ui.enquireUrl };
  return (
    <>
      <PageBanner data={banner} />
      <Section><AboutStorySection data={story} /></Section>
      <Section className="bg-sand"><ProductGridSection data={catalog} related /></Section>
      <div className="pt-16"><CtaBanner data={sections.CtaBanner.variants.CtaBanner} /></div>
    </>
  );
}

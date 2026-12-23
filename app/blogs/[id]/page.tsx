import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import BlogDetailSection from "@/components/sections/Blog/BlogDetailSection";
import BlogListSection from "@/components/sections/Blog/BlogListSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import Section from "@/components/ui/Section";

const sections = data.categories.Organicfarm.sections;
const listing = sections.BlogListing.variants.OrganicFarmBlogListing1;
type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => listing.blogs.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: listing.blogs.find((x) => x.id === id)?.title };
}

export default async function BlogDetail({ params }: Props) {
  const { id } = await params;
  const blog = listing.blogs.find((x) => x.id === id);
  if (!blog) notFound();
  const base = sections.PageBanner.variants.OrganicFarmBlogPageBanner1;
  const banner = { ...base, title: blog.title, description: `${blog.category} · ${blog.date}`, backgroundImage: blog.image, breadcrumbs: [base.breadcrumbs[0], { label: `${listing.ui.crumbLabel} / ${blog.category}` }] };
  return (
    <>
      <PageBanner data={banner} />
      <Section><BlogDetailSection blog={blog} /></Section>
      <Section className="bg-sand"><BlogListSection data={listing} related /></Section>
      <div className="pt-16"><CtaBanner data={sections.CtaBanner.variants.CtaBanner} /></div>
    </>
  );
}

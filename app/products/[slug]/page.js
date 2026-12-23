import { notFound } from "next/navigation";
import { Button, CTA, PageHero, Section, Title } from "@/components/ui";
import { ProductGrid, Split } from "@/components/sections";
import { products } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: products.find((p) => p.slug === slug)?.title };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero title={p.title} text={p.short} image={p.image} crumb={`Products / ${p.title}`} />
      <Section><Split eyebrow={p.price} title={p.title} text={`${p.short} Sourced from partner farms and packed in small lots.`} image={p.image} points={p.notes}><Button href="/enquiry">Order enquiry</Button></Split></Section>
      <Section className="bg-sand"><Title eyebrow="More" title="You may also like" /><ProductGrid /></Section>
      <div className="pt-16"><CTA /></div>
    </>
  );
}

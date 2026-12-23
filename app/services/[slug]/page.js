import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { Button, CTA, PageHero, Section, Title } from "@/components/ui";
import { Split, Steps } from "@/components/sections";
import { services } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: services.find((s) => s.slug === slug)?.title };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHero title={s.title} text={s.short} image={s.image} crumb={`Services / ${s.title}`} />
      <Section>
        <Split eyebrow="Overview" title={`${s.title} with Mittiva`} text={s.intro} image={s.image} points={s.points}><Button href="/enquiry">Enquire now</Button></Split>
        <Reveal className="mt-14 flex flex-wrap justify-center gap-3">
          {services.filter((x) => x.slug !== slug).map((x) => <Link key={x.slug} href={`/services/${x.slug}`} className="rounded-full bg-sand px-5 py-2.5 text-sm font-bold transition hover:bg-ink hover:text-sand">{x.title}</Link>)}
        </Reveal>
      </Section>
      <Section className="bg-sand"><Title eyebrow="Process" title="What happens next" /><Steps /></Section>
      <div className="pt-16"><CTA /></div>
    </>
  );
}

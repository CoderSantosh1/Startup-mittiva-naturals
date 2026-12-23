import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { CTA, PageHero, Section, Title } from "@/components/ui";
import { PostGrid } from "@/components/sections";
import { posts, img } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: posts.find((p) => p.slug === slug)?.title };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero title={p.title} text={`${p.tag} · ${p.date}`} image={p.image} crumb={`Journal / ${p.tag}`} />
      <Section>
        <article className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-ink/80">
          <Reveal from="zoom"><img src={img(p.image, 1100)} alt="" className="aspect-video w-full rounded-3xl object-cover" /></Reveal>
          <Reveal><p className="font-display text-2xl text-ink">{p.excerpt}</p></Reveal>
          {p.body.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}
        </article>
      </Section>
      <Section className="bg-sand"><Title eyebrow="Journal" title="Keep reading" /><PostGrid limit={3} /></Section>
      <div className="pt-16"><CTA /></div>
    </>
  );
}

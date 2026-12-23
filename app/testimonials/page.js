import Testimonials from "@/components/Testimonials";
import Reveal from "@/components/Reveal";
import { CTA, PageHero, Section } from "@/components/ui";
import { Grid } from "@/components/sections";
import { testimonials } from "@/lib/data";
export const metadata = { title: "Testimonials" };
export default function Page() {
  return (
    <>
      <PageHero title="Testimonials" text="Sample reviews. Swap in your real customers before launch." image="1533900298318-6b8da08a523e" />
      <Section><Testimonials /></Section>
      <Section className="bg-sand">
        <Grid cols="lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100} className="rounded-3xl bg-white p-7">
              <p className="text-marigold">★★★★★</p><p className="mt-3 text-sm">“{t.quote}”</p><p className="mt-4 font-bold">{t.name}</p><p className="text-xs text-ink/60">{t.role}</p>
            </Reveal>
          ))}
        </Grid>
      </Section>
      <div className="pt-16"><CTA /></div>
    </>
  );
}

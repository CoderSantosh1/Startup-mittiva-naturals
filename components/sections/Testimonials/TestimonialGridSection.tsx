import Grid from "@/components/ui/Grid";
import Reveal from "@/components/ui/Reveal";
import type { TestimonialData } from "@/type/section";

export default function TestimonialGridSection({ data }: { data: TestimonialData }) {
  return (
    <Grid cols="lg:grid-cols-4">
      {data.testimonials.map((t, i) => (
        <Reveal key={t.id} delay={i * 100} className="rounded-3xl bg-white p-7">
          <p className="text-marigold">{"★".repeat(t.rating)}</p><p className="mt-3 text-sm">“{t.content}”</p><p className="mt-4 font-bold">{t.name}</p><p className="text-xs text-ink/60">{t.role}</p>
        </Reveal>
      ))}
    </Grid>
  );
}

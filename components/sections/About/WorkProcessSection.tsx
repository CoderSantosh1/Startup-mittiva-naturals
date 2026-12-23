import Grid from "@/components/ui/Grid";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import type { WorkProcessData } from "@/type/section";

export default function WorkProcessSection({ data, page }: { data: WorkProcessData; page: keyof WorkProcessData["headings"] }) {
  const heading = data.headings[page];
  return (
    <>
      <Title eyebrow={heading.subtitle} title={heading.title} />
      <Grid cols="lg:grid-cols-4">
        {data.steps.map(({ title, desc }, i) => (
          <Reveal key={title} delay={i * 140} className="relative rounded-3xl border-2 border-dashed border-ink/20 p-7">
            <span className="font-display text-5xl font-bold text-clay/80">0{i + 1}</span>
            <h3 className="mt-3 font-display text-2xl font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-ink/70">{desc}</p>
          </Reveal>
        ))}
      </Grid>
    </>
  );
}

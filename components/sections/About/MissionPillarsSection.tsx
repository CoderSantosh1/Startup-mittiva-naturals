import Grid from "@/components/ui/Grid";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import type { MissionPillarsData } from "@/type/section";

export default function MissionPillarsSection({ data }: { data: MissionPillarsData }) {
  return (
    <>
      <Title eyebrow={data.subtitle} title={data.title} />
      <Grid>
        {data.features.map(({ icon, title, desc }, i) => (
          <Reveal key={title} delay={(i % 3) * 120}>
            <div className="group h-full rounded-3xl bg-white p-7 ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sand text-2xl transition group-hover:rotate-12 group-hover:bg-marigold">{icon}</span>
              <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{desc}</p>
            </div>
          </Reveal>
        ))}
      </Grid>
    </>
  );
}

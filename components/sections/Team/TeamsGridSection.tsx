import Grid from "@/components/ui/Grid";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import { sized } from "@/components/ui/img";
import type { TeamData } from "@/type/section";

export default function TeamsGridSection({ data, title = data.ui.title }: { data: TeamData; title?: string }) {
  return (
    <>
      <Title eyebrow={data.ui.subtitle} title={title} />
      <Grid cols="lg:grid-cols-4">
        {data.teams.map((m, i) => (
          <Reveal key={m.id} delay={i * 100} className="group text-center">
            <div className="mx-auto aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl bg-sand">
              <img src={sized(m.image, 500)} alt={m.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold">{m.name}</h3>
            <p className="text-sm text-clay">{m.role}</p>
          </Reveal>
        ))}
      </Grid>
    </>
  );
}

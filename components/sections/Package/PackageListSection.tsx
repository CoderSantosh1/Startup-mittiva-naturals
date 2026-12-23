import Button from "@/components/ui/Button";
import Grid from "@/components/ui/Grid";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import type { PackageData } from "@/type/section";

export default function PackageListSection({ data }: { data: PackageData }) {
  const { ui } = data;
  return (
    <>
      <Title eyebrow={ui.subtitle} title={ui.title} />
      <Grid>
        {data.packages.map((p, i) => (
          <Reveal key={p.name} delay={i * 120} className="h-full">
            <div className={`flex h-full flex-col rounded-3xl p-8 transition hover:-translate-y-2 ${p.recommended ? "bg-ink text-sand shadow-2xl" : "bg-white ring-1 ring-ink/10"}`}>
              <h3 className="font-display text-2xl font-semibold">{p.name}</h3><p className="text-sm opacity-70">{p.audience}</p>
              <p className="mt-4 font-display text-5xl font-bold text-clay">{ui.currency}{p.price}<span className="text-sm opacity-70"> {ui.periodSuffix}</span></p>
              <ul className="my-6 flex-1 space-y-2 text-sm">{p.features.map((x) => <li key={x}>✓ {x}</li>)}</ul>
              <Button href={ui.chooseUrl}>{ui.chooseText} {p.name}</Button>
            </div>
          </Reveal>
        ))}
      </Grid>
    </>
  );
}

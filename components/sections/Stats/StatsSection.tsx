import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import type { StatsData } from "@/type/section";

export default function StatsSection({ data }: { data: StatsData }) {
  return (
    <section className="bg-ink text-sand">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-14 text-center lg:grid-cols-4">
        {data.stats.map(({ value, suffix, label }, i) => (
          <Reveal key={label} delay={i * 120}>
            <p className="font-display text-4xl font-semibold text-marigold sm:text-5xl"><Counter to={Number(value)} suffix={suffix} /></p>
            <p className="mt-2 text-sm text-sand/75">{label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

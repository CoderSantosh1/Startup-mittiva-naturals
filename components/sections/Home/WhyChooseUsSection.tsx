import Counter from "@/components/ui/Counter";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import { sized } from "@/components/ui/img";
import type { WhyChooseUsData } from "@/type/section";

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";

export default function WhyChooseUsSection({ data }: { data: WhyChooseUsData }) {
  return (
    <section className="relative bg-cover bg-center py-24 text-center text-white sm:py-36 lg:bg-fixed" style={{ backgroundImage: `url(${data.backgroundImage})` }}>
      <div className="absolute inset-0 bg-deep/55" />
      <div className={`${wrap} relative`}>
        <Reveal from="zoom">
          <Label center light>{data.tagline}</Label>
          <h2 className="font-display text-4xl font-semibold sm:text-6xl">{data.title}</h2>
        </Reveal>
        <Reveal delay={150} className="mt-7 flex flex-wrap justify-center gap-3">
          {data.points.map((r) => (
            <span key={r} className="rounded-full border border-white/40 bg-white/10 px-5 py-2 text-sm font-bold backdrop-blur">✓ {r}</span>
          ))}
        </Reveal>
        <div className="mt-10 flex flex-wrap justify-center gap-x-14 gap-y-6">
          {data.stats.map(({ value, suffix, label }, i) => (
            <Reveal key={label} delay={i * 150}>
              <p className="font-display text-4xl font-bold text-marigold sm:text-5xl"><Counter to={Number(value)} suffix={suffix} /></p>
              <p className="text-sm font-bold uppercase tracking-widest">{label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

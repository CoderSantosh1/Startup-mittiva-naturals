import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import { sized } from "@/components/ui/img";
import type { HighlightData } from "@/type/section";

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";
const h2 = "font-display text-3xl font-semibold leading-tight sm:text-5xl";

export default function HowItWorksSection({ data }: { data: HighlightData }) {
  return (
    <section className="bg-deep py-16 text-sand sm:py-24">
      <div className={wrap}>
        <Reveal className="text-center">
          <Label center light>{data.tagline}</Label>
          <h2 className={h2}>{data.title}</h2>
        </Reveal>
        <div className="relative mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          <span className="absolute inset-x-0 top-1/2 hidden border-t-2 border-dashed border-marigold/50 lg:block" />
          {data.steps.map(({ title, image }, i) => (
            <Reveal key={title} delay={i * 160} className={`relative text-center ${i % 2 ? "lg:mt-16" : "lg:mb-16"}`}>
              <img src={sized(image, 500)} alt={title} loading="lazy" className="mx-auto aspect-[3/4] w-full max-w-60 rounded-full object-cover ring-4 ring-marigold/40" />
              <span className="relative mx-auto -mt-6 grid h-12 w-12 place-items-center rounded-full bg-marigold font-display text-xl font-bold text-deep">{i + 1}</span>
              <p className="mt-2 font-display text-2xl">{title}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

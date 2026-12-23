import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import type { CtaBannerData } from "@/type/section";

export default function CtaBanner({ data }: { data: CtaBannerData }) {
  return (
    <section className="px-5 pb-16 sm:px-6 sm:pb-24">
      <Reveal from="zoom" className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-clay px-6 py-14 text-center text-white sm:px-12">
        <div className="absolute -right-16 -top-16 h-56 w-56 animate-float rounded-full bg-marigold/50" />
        <div className="absolute -bottom-20 -left-10 h-56 w-56 animate-float rounded-full bg-ink/30" style={{ animationDelay: "-3s" }} />
        <div className="relative">
          <h2 className="font-display text-3xl font-semibold sm:text-5xl">{data.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/90">{data.description}</p>
          {data.ctaText && data.ctaUrl && <div className="mt-8"><Button href={data.ctaUrl} tone="light">{data.ctaText}</Button></div>}
        </div>
      </Reveal>
    </section>
  );
}

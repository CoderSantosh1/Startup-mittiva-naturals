import Button from "@/components/ui/Button";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import type { HomeCtaData } from "@/type/section";

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";

export default function HomeCtaSection({ data }: { data: HomeCtaData }) {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <img src={data.backgroundImage} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full animate-kenburns object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-deep/30 to-deep/85" />
      <div className={`${wrap} flex min-h-[26rem] flex-col items-center justify-end pb-14 text-center sm:min-h-[32rem]`}>
        <Reveal>
          <Label center light>{data.tagline}</Label>
          <h2 className="font-display text-4xl font-semibold sm:text-6xl">{data.title}</h2>
          <div className="mt-7"><Button href={data.ctaUrl}>{data.ctaText}</Button></div>
        </Reveal>
      </div>
    </section>
  );
}

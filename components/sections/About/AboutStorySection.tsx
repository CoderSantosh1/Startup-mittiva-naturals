import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import { sized } from "@/components/ui/img";
import type { AboutStoryData } from "@/type/section";

export default function AboutStorySection({ data, flip, children }: { data: AboutStoryData; flip?: boolean; children?: ReactNode }) {
  return (
    <>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal from={flip ? "right" : "left"} className={flip ? "lg:order-2" : ""}>
          <img src={sized(data.image, 1000)} alt="" loading="lazy" className="aspect-[5/4] w-full rounded-t-[8rem] rounded-b-3xl object-cover sm:rounded-t-[14rem]" />
        </Reveal>
        <div>
          <Title center={false} eyebrow={data.tagline} title={data.title} text={data.description} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {data.points.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 90} className="flex gap-2 rounded-2xl bg-sand p-4 text-sm font-semibold"><span className="text-clay">✓</span>{p}</Reveal>
            ))}
          </ul>
          {data.ctaText && data.ctaUrl && <Reveal className="mt-8"><Button href={data.ctaUrl}>{data.ctaText}</Button></Reveal>}
        </div>
      </div>
      {children}
    </>
  );
}

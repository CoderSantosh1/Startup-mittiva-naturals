"use client";
import { useState } from "react";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import { sized } from "@/components/ui/img";
import type { TestimonialData } from "@/type/section";

export default function TestimonialsSection({ data }: { data: TestimonialData }) {
  const [i, setI] = useState(0);
  const t = data.testimonials[i];
  return (
    <section className="pt-16 sm:pt-24">
      <Reveal className="mx-auto mb-8 max-w-7xl px-5 sm:px-6">
        <Label>{data.ui.sectionTag}</Label>
        <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">{data.ui.sectionTitle}</h2>
      </Reveal>
      <div className="relative">
      <img src={data.image} alt={data.imageAlt} loading="lazy" className="h-72 w-full object-cover sm:h-96 lg:h-[560px] lg:w-[68%]" />
      <div className="relative mx-4 -mt-16 rounded-3xl bg-ink p-7 text-sand shadow-2xl sm:mx-10 sm:p-10 lg:absolute lg:right-10 lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-[40%] lg:max-w-lg lg:-translate-y-1/2">
        <p className="font-display text-7xl leading-none text-marigold">“</p>
        <blockquote key={i} className="min-h-28 animate-rise font-display text-xl leading-relaxed sm:text-2xl">{t.content}</blockquote>
        <p className="mt-5 text-sm"><b>{t.name}</b> · <span className="text-sand/70">{t.role}</span></p>
        <div className="mt-6 flex gap-3">
          {data.testimonials.map((x, n) => (
            <button key={x.name} onClick={() => setI(n)} aria-label={`Show review by ${x.name}`} className={`h-12 w-12 overflow-hidden rounded-full ring-2 transition ${n === i ? "scale-110 ring-marigold" : "opacity-60 ring-transparent hover:opacity-100"}`}>
              <img src={sized(x.image, 120)} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
    </section>
  );
}

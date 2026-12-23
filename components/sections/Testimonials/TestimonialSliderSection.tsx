"use client";
import { useEffect, useState } from "react";
import { sized } from "@/components/ui/img";
import type { TestimonialData } from "@/type/section";

export default function TestimonialSliderSection({ data }: { data: TestimonialData }) {
  const { testimonials } = data;
  const [i, setI] = useState(0);
  const count = testimonials.length;
  useEffect(() => {
    const t = setTimeout(() => setI((i + 1) % count), 6000);
    return () => clearTimeout(t);
  }, [i, count]);
  const t = testimonials[i];
  const arrow = "grid h-11 w-11 place-items-center rounded-full ring-1 ring-ink/20 transition hover:bg-ink hover:text-sand";
  return (
    <div className="mx-auto max-w-3xl text-center">
      <figure key={i} className="animate-rise rounded-[2rem] bg-white p-7 shadow-xl shadow-ink/5 sm:p-12">
        <div className="text-marigold">★★★★★</div>
        <blockquote className="mt-4 font-display text-xl leading-relaxed sm:text-2xl">“{t.content}”</blockquote>
        <figcaption className="mt-7 flex items-center justify-center gap-3 text-left">
          <img src={sized(t.image, 160)} alt="" className="h-14 w-14 rounded-full object-cover" />
          <span><b className="block">{t.name}</b><span className="text-sm text-ink/60">{t.role}</span></span>
        </figcaption>
      </figure>
      <div className="mt-6 flex items-center justify-center gap-4">
        <button className={arrow} aria-label="Previous" onClick={() => setI((i + count - 1) % count)}>←</button>
        {testimonials.map((x, n) => (
          <button key={x.name} aria-label={`Show review ${n + 1}`} onClick={() => setI(n)} className={`h-2.5 rounded-full transition-all ${n === i ? "w-8 bg-clay" : "w-2.5 bg-ink/20"}`} />
        ))}
        <button className={arrow} aria-label="Next" onClick={() => setI((i + 1) % count)}>→</button>
      </div>
    </div>
  );
}

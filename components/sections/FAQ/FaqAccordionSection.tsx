"use client";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import type { FaqData } from "@/type/section";

export default function FaqAccordionSection({ data }: { data: FaqData }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {data.faqs.map((f, i) => (
        <Reveal key={f.question} delay={i * 70} className="rounded-2xl bg-white ring-1 ring-ink/10">
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-semibold">
            {f.question}<span className={`text-2xl text-clay transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
          </button>
          <div className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden"><p className="px-5 pb-5 text-ink/70">{f.answer}</p></div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

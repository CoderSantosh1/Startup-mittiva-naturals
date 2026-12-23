"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Label from "@/components/ui/Label";
import Lightbox from "@/components/ui/Lightbox";
import Reveal from "@/components/ui/Reveal";
import { sized } from "@/components/ui/img";
import type { GalleryData } from "@/type/section";

export default function HomeGallerySection({ data }: { data: GalleryData }) {
  const [open, setOpen] = useState<number | null>(null);
  const { portfolio, ui } = data;
  return (
    <section className="overflow-hidden py-16 sm:py-24">
      <Reveal className="mx-auto mb-8 flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-6">
        <div>
          <Label>{ui.homeSubtitle}</Label>
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">{ui.homeTitle}</h2>
        </div>
        <Button href={ui.viewAllUrl} tone="ink">{ui.viewAllText}</Button>
      </Reveal>
      <div className="-rotate-2 space-y-4 py-4">
        {[0, 6].map((start, r) => {
          const row = portfolio.slice(start, start + 6);
          return (
            <div key={start} className={`flex w-max animate-marquee hover:[animation-play-state:paused] ${r ? "[animation-direction:reverse]" : ""}`}>
              {[...row, ...row].map((item, i) => (
                <button key={i} onClick={() => setOpen(start + (i % row.length))} aria-label={`${ui.openLabel} ${start + (i % row.length) + 1}`} aria-hidden={i >= row.length} tabIndex={i >= row.length ? -1 : 0} className="group mr-4 h-36 w-56 cursor-zoom-in overflow-hidden rounded-2xl sm:h-52 sm:w-80">
                  <img src={sized(item.image, 600)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                </button>
              ))}
            </div>
          );
        })}
      </div>
      <Lightbox list={portfolio} index={open} onChange={setOpen} labels={ui} />
    </section>
  );
}

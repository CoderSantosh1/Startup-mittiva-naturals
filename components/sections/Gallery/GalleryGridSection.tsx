"use client";
import { useState } from "react";
import Lightbox from "@/components/ui/Lightbox";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import { sized } from "@/components/ui/img";
import type { GalleryData } from "@/type/section";

export default function GalleryGridSection({ data }: { data: GalleryData }) {
  const [open, setOpen] = useState<number | null>(null);
  const { portfolio, ui } = data;
  return (
    <>
      <Title eyebrow={ui.subtitle} title={ui.title} />
      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {portfolio.map((item, i) => (
          <Reveal key={item.id} from="zoom" delay={(i % 4) * 90}>
            <button onClick={() => setOpen(i)} aria-label={`${ui.openLabel} ${i + 1}`} className="group block aspect-square w-full overflow-hidden rounded-2xl bg-sand">
              <img src={sized(item.image, 600)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:rotate-2 group-hover:scale-110" />
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox list={portfolio} index={open} onChange={setOpen} labels={ui} />
    </>
  );
}

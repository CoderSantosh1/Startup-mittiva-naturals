"use client";
import { useState } from "react";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
import { gallery, img } from "@/lib/data";

export default function Gallery({ limit }) {
  const list = gallery.slice(0, limit ?? gallery.length);
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {list.map((id, i) => (
          <Reveal key={id} from="zoom" delay={(i % 4) * 90}>
            <button onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1}`} className="group block aspect-square w-full overflow-hidden rounded-2xl bg-sand">
              <img src={img(id, 600)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:rotate-2 group-hover:scale-110" />
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox list={list} index={open} onChange={setOpen} />
    </>
  );
}

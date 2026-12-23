"use client";
import { useState } from "react";
import Lightbox from "@/components/Lightbox";
import { gallery, img } from "@/lib/data";

export default function Ribbon() {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="-rotate-2 space-y-4 py-4">
        {[0, 6].map((start, r) => {
          const row = gallery.slice(start, start + 6);
          return (
            <div key={start} className={`flex w-max animate-marquee hover:[animation-play-state:paused] ${r ? "[animation-direction:reverse]" : ""}`}>
              {[...row, ...row].map((id, i) => (
                <button key={i} onClick={() => setOpen(start + (i % row.length))} aria-label={`Open photo ${start + (i % row.length) + 1}`} aria-hidden={i >= row.length} tabIndex={i >= row.length ? -1 : 0} className="group mr-4 h-36 w-56 cursor-zoom-in overflow-hidden rounded-2xl sm:h-52 sm:w-80">
                  <img src={img(id, 600)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                </button>
              ))}
            </div>
          );
        })}
      </div>
      <Lightbox list={gallery} index={open} onChange={setOpen} />
    </>
  );
}

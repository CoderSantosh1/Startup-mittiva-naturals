"use client";
import { useEffect } from "react";
import { img } from "@/lib/data";

const btn = "absolute grid h-11 w-11 place-items-center rounded-full bg-sand text-ink transition hover:bg-marigold";

export default function Lightbox({ list, index, onChange }) {
  const open = index !== null;
  const step = (d) => onChange((index + d + list.length) % list.length);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => onChange(null)} className="fixed inset-0 z-50 grid place-items-center bg-deep/95 p-4">
      <img key={index} src={img(list[index], 1600)} alt="" onClick={(e) => e.stopPropagation()} className="max-h-[70dvh] max-w-full animate-rise rounded-2xl" />
      <button aria-label="Close" className={`${btn} right-4 top-4`}>✕</button>
      <button aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className={`${btn} bottom-5 left-[calc(50%-3.5rem)]`}>←</button>
      <button aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className={`${btn} bottom-5 left-[calc(50%+0.75rem)]`}>→</button>
    </div>
  );
}

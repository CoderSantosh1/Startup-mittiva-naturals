"use client";
import { useEffect } from "react";
import { sized } from "./img";
import type { GalleryData, GalleryItem } from "@/type/section";

const btn = "absolute grid h-11 w-11 place-items-center rounded-full bg-sand text-ink transition hover:bg-marigold";

interface LightboxProps {
  list: GalleryItem[];
  index: number | null;
  onChange: (index: number | null) => void;
  labels: GalleryData["ui"];
}

export default function Lightbox({ list, index, onChange, labels }: LightboxProps) {
  const open = index !== null;
  const step = (d: number) => {
    if (index !== null) onChange((index + d + list.length) % list.length);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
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

  if (index === null) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={labels.fullscreenAlt} onClick={() => onChange(null)} className="fixed inset-0 z-50 grid place-items-center bg-deep/95 p-4">
      <img key={index} src={sized(list[index].image, 1600)} alt="" onClick={(e) => e.stopPropagation()} className="max-h-[70dvh] max-w-full animate-rise rounded-2xl" />
      <button aria-label={labels.closeLabel} className={`${btn} right-4 top-4`}>✕</button>
      <button aria-label={labels.previousLabel} onClick={(e) => { e.stopPropagation(); step(-1); }} className={`${btn} bottom-5 left-[calc(50%-3.5rem)]`}>←</button>
      <button aria-label={labels.nextLabel} onClick={(e) => { e.stopPropagation(); step(1); }} className={`${btn} bottom-5 left-[calc(50%+0.75rem)]`}>→</button>
    </div>
  );
}

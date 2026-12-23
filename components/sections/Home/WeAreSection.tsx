"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Button from "@/components/ui/Button";
import { sized } from "@/components/ui/img";
import type { FeatureData } from "@/type/section";

const icons: Record<string, string> = {
  leaf: "M5 19c0-8 5-13 14-14 0 9-5 14-13 14m-1 0c2-5 5-8 9-10",
  rupee: "M7 5h10M7 9h10M8 5c7 0 7 9 0 9l7 6",
  truck: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-.1M17 19a2 2 0 1 0 0-.1",
};
// layout of the three collage photos
const layout = [["row-span-2", "left"], ["", "down"], ["", "up"]];
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function WeAreSection({ data }: { data: FeatureData }) {
  const total = Number(data.experienceYears);
  const ref = useRef<HTMLElement>(null);
  const [years, setYears] = useState(total);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    // photos and text are watched separately, so on phones each plays when you reach it
    const parts = ref.current?.querySelectorAll(".about") ?? [];
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, intersectionRatio, isIntersecting }) => {
        const counts = target.hasAttribute("data-count");
        if (intersectionRatio >= 0.3) {
          if (target.classList.contains("in")) return;
          target.classList.add("in");
          if (!counts) return;
          let n = 0;
          setYears(0);
          timer = setInterval(() => {
            setYears(++n);
            if (n >= total) clearInterval(timer);
          }, 130);
        } else if (!isIntersecting) {
          target.classList.remove("in"); // replay on the next visit
          if (counts) clearInterval(timer);
        }
      });
    }, { threshold: [0, 0.3] });
    parts.forEach((el) => {
      el.classList.add("armed");
      io.observe(el);
    });
    return () => { io.disconnect(); clearInterval(timer); };
  }, [total]);

  return (
    <section ref={ref} className="overflow-x-clip bg-sand py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div data-count className="about relative grid h-[22rem] grid-cols-[1.35fr_1fr] grid-rows-2 gap-3 sm:h-[28rem] sm:gap-4 lg:h-[clamp(24rem,72vh,32rem)]">
          {data.images.slice(0, layout.length).map(({ image, imageAlt }, i) => (
            <div key={image} data-wipe={layout[i][1]} style={delay(i * 300)} className={`min-h-0 overflow-hidden rounded-3xl ${layout[i][0]}`}>
              <img src={sized(image, 900)} alt={imageAlt} className="h-full w-full animate-kenburns object-cover" style={{ animationDuration: `${9 + i * 2}s` }} />
            </div>
          ))}
          <div className="absolute left-[57.4%] top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div data-pop style={delay(900)} className="relative grid h-20 w-20 place-items-center rounded-full bg-clay text-center text-white ring-8 ring-sand sm:h-28 sm:w-28">
              <span className="absolute inset-0 animate-ping rounded-full bg-clay/40 [animation-duration:2.4s]" />
              <span className="absolute -inset-5 animate-spin rounded-full border-[3px] border-dashed border-marigold [animation-duration:12s]" />
              <span className="relative"><b className="block font-display text-2xl tabular-nums sm:text-4xl">{years}</b><span className="text-[10px] font-bold uppercase tracking-widest">{data.experienceText}</span></span>
            </div>
          </div>
        </div>

        <div className="about">
          <p data-rise className="mb-4 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.25em] text-clay">
            <span className="inline-block animate-bounce text-lg">🌿</span> {data.tagline} <span data-line style={delay(400)} className="h-0.5 w-24 origin-left bg-clay" />
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">
            <span className="block overflow-hidden pb-1"><span data-slide style={delay(250)} className="block">{data.title}</span></span>
            <span className="block overflow-hidden pb-1"><em data-slide style={delay(500)} className="block text-clay">{data.titleHighlight}</em></span>
          </h2>
          <p data-rise style={delay(750)} className="mt-4 text-ink/70">{data.description}</p>
          <ul className="mt-7 grid grid-cols-3 gap-3">
            {data.promises.map(({ title, icon }, i) => (
              <li key={title} data-pop style={delay(950 + i * 220)}>
                <div className="group h-full rounded-2xl bg-shell p-3 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-4">
                  <span className="mx-auto grid h-12 w-12 animate-float place-items-center rounded-full bg-ink text-marigold [animation-duration:3s] group-hover:bg-clay" style={{ animationDelay: `${i * 0.5}s` }}>
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[icon]} /></svg>
                  </span>
                  <span className="mt-2 block text-xs font-bold sm:text-sm">{title}</span>
                </div>
              </li>
            ))}
          </ul>
          <div data-rise style={delay(1650)} className="mt-7"><Button href={data.ctaUrl} tone="ink">{data.ctaText}</Button></div>
        </div>
      </div>
    </section>
  );
}

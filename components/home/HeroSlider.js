"use client";
import { useEffect, useState } from "react";
import { img } from "@/lib/data";

const slides = [
  { eyebrow: "Natural Farming", lines: ["Pure & Honest", "Food For A"], accent: "Healthier Tomorrow", image: "1589923188900-85dae523342b", alt: "Farmer tending young plants in a field", pos: "object-[50%_35%]", box: "lg:w-[78%]" },
  { eyebrow: "Sustainable Agriculture", lines: ["Naturally Grown", "Fresh From Our"], accent: "Partner Farms", image: "1530507629858-e4977d30e9e0", alt: "Farmer holding freshly pulled seedlings", pos: "object-[50%_22%]", box: "lg:w-[66%]" },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((i + 1) % slides.length), 5500);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="relative h-[min(78svh,560px)] min-h-[420px] overflow-hidden bg-deep text-white lg:h-[clamp(460px,42vw,660px)]">
      {slides.map((s, n) => (
        <div key={s.image} aria-hidden={n !== i} className={`absolute inset-0 transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`}>
          <div className={`absolute inset-y-0 right-0 w-full overflow-hidden lg:[mask-image:linear-gradient(to_right,transparent,black_30%)] ${s.box}`}>
            <img src={img(s.image, 1800)} alt={s.alt} className={`h-full w-full origin-top object-cover transition-transform duration-[7000ms] ease-out ${s.pos} ${n === i ? "scale-110" : "scale-100"}`} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/55 to-transparent lg:bg-gradient-to-r lg:from-deep lg:from-20% lg:via-deep/60 lg:via-45% lg:to-transparent lg:to-75%" />
        </div>
      ))}

      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-20 sm:px-6 lg:justify-center lg:pb-0">
        <div key={i}>
          <p className="flex animate-rise items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] sm:text-sm sm:tracking-[0.25em]">
            <span className="text-lg text-marigold">🌿</span>{slides[i].eyebrow}
            <span className="hidden h-px w-32 bg-marigold sm:block" />
          </p>
          <h1 className="mt-5 font-display text-[1.75rem] font-bold uppercase leading-[1.12] min-[400px]:text-4xl sm:text-5xl xl:text-6xl">
            {slides[i].lines.map((l, n) => (
              <span key={l} className="block animate-rise" style={{ animationDelay: `${0.12 * (n + 1)}s` }}>{l}</span>
            ))}
            <span className="block animate-rise text-marigold" style={{ animationDelay: "0.4s" }}>{slides[i].accent}</span>
          </h1>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/25 px-3 py-2">
        {slides.map((s, n) => (
          <button key={s.image} aria-label={`Go to slide ${n + 1}`} onClick={() => setI(n)} className={`h-2.5 rounded-full transition-all ${n === i ? "w-8 bg-marigold" : "w-2.5 bg-white/60"}`} />
        ))}
      </div>
    </section>
  );
}

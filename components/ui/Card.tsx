import Link from "next/link";
import Reveal from "./Reveal";
import { sized } from "./img";

interface CardProps {
  href: string;
  image: string;
  title: string;
  text: string;
  meta?: string;
  readMoreText: string;
  delay?: number;
}

export default function Card({ href, image, title, text, meta, readMoreText, delay = 0 }: CardProps) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-ink/15">
        <div className="aspect-[4/3] overflow-hidden bg-sand">
          <img src={sized(image, 800)} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        </div>
        <div className="flex flex-1 flex-col p-6">
          {meta && <p className="text-xs font-bold uppercase tracking-widest text-clay">{meta}</p>}
          <h3 className="mt-2 font-display text-2xl font-semibold">{title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{text}</p>
          <span className="mt-5 text-sm font-bold text-clay">{readMoreText} <span className="inline-block transition-transform group-hover:translate-x-2">→</span></span>
        </div>
      </Link>
    </Reveal>
  );
}

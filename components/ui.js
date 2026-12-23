import Link from "next/link";
import Reveal from "./Reveal";
import { img } from "@/lib/data";

export function Button({ href, children, tone = "clay" }) {
  const tones = {
    clay: "bg-clay text-white hover:bg-ink",
    ink: "bg-ink text-sand hover:bg-clay",
    light: "bg-sand text-ink hover:bg-marigold",
    ghost: "border border-sand/50 text-sand hover:bg-sand hover:text-ink",
  };
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-bold transition hover:-translate-y-0.5 ${tones[tone]}`}>
      {children}<span className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}

export function Title({ eyebrow, title, text, center = true }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-clay">✦ {eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {text && <p className="mt-4 leading-relaxed text-ink/70">{text}</p>}
    </Reveal>
  );
}

export function Section({ children, className = "" }) {
  return (
    <section className={`overflow-x-clip py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6">{children}</div>
    </section>
  );
}

export function PageHero({ title, text, image, crumb }) {
  return (
    <section className="relative isolate overflow-hidden bg-deep text-sand">
      <img src={img(image, 1600)} alt="" className="absolute inset-0 -z-10 h-full w-full animate-kenburns object-cover opacity-40" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-28">
        <p className="animate-rise text-sm text-marigold"><Link href="/">Home</Link> / {crumb || title}</p>
        <h1 className="mt-3 max-w-3xl animate-rise font-display text-4xl font-semibold leading-tight sm:text-6xl" style={{ animationDelay: "0.1s" }}>{title}</h1>
        {text && <p className="mt-4 max-w-xl animate-rise text-sand/85" style={{ animationDelay: "0.25s" }}>{text}</p>}
      </div>
    </section>
  );
}

export function Card({ href, image, title, text, meta, delay = 0 }) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-ink/15">
        <div className="aspect-[4/3] overflow-hidden bg-sand">
          <img src={img(image, 800)} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        </div>
        <div className="flex flex-1 flex-col p-6">
          {meta && <p className="text-xs font-bold uppercase tracking-widest text-clay">{meta}</p>}
          <h3 className="mt-2 font-display text-2xl font-semibold">{title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{text}</p>
          <span className="mt-5 text-sm font-bold text-clay">Read more <span className="inline-block transition-transform group-hover:translate-x-2">→</span></span>
        </div>
      </Link>
    </Reveal>
  );
}

export function CTA({ title = "Let’s grow something good together", text = "Tell us about your kitchen or your field. We reply with a plan, not a sales pitch." }) {
  return (
    <section className="px-5 pb-16 sm:px-6 sm:pb-24">
      <Reveal from="zoom" className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-clay px-6 py-14 text-center text-white sm:px-12">
        <div className="absolute -right-16 -top-16 h-56 w-56 animate-float rounded-full bg-marigold/50" />
        <div className="absolute -bottom-20 -left-10 h-56 w-56 animate-float rounded-full bg-ink/30" style={{ animationDelay: "-3s" }} />
        <div className="relative">
          <h2 className="font-display text-3xl font-semibold sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/90">{text}</p>
          <div className="mt-8"><Button href="/enquiry" tone="light">Start an enquiry</Button></div>
        </div>
      </Reveal>
    </section>
  );
}

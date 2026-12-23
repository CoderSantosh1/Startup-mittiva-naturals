import Reveal from "./Reveal";

export default function Title({ eyebrow, title, text, center = true }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-clay">✦ {eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {text && <p className="mt-4 leading-relaxed text-ink/70">{text}</p>}
    </Reveal>
  );
}

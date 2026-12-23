import Reveal from "@/components/ui/Reveal";
import type { LegalVariant } from "@/type/section";

export default function PolicyContentSection({ data }: { data: LegalVariant }) {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {data.terms.map(({ title, desc }) => (
        <Reveal key={title}><h2 className="font-display text-2xl font-semibold">{title}</h2><p className="mt-2 leading-relaxed text-ink/70">{desc}</p></Reveal>
      ))}
    </div>
  );
}

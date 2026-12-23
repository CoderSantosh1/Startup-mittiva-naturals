import Reveal from "@/components/Reveal";
import { PageHero, Section } from "@/components/ui";
export const metadata = { title: "Terms of Use" };
const parts = [["Using this site","Content is for general information."],["Orders","Orders are confirmed only after we reply."],["Pricing","Prices may change with season and availability."],["Contact","Write to us with any question about these terms."]];
export default function Page() {
  return (
    <>
      <PageHero title="Terms of Use" text="Placeholder text. Have it reviewed before going live." image="1550989460-0adf9ea622e2" />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          {parts.map(([h, p]) => (<Reveal key={h}><h2 className="font-display text-2xl font-semibold">{h}</h2><p className="mt-2 leading-relaxed text-ink/70">{p}</p></Reveal>))}
        </div>
      </Section>
    </>
  );
}

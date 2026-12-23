import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { Button, PageHero, Section, Title } from "@/components/ui";
import { Grid } from "@/components/sections";
export const metadata = { title: "Harvest Boxes" };
const plans = [["Sprout", "₹349", "For 1–2 people", ["5 seasonal vegetables", "1 herb bunch", "Weekly delivery"]], ["Harvest", "₹649", "For a family of 4", ["8 vegetables", "2 fruits", "Herbs and greens"]], ["Orchard", "₹999", "For big kitchens", ["10 vegetables", "4 fruits", "1 pantry item"]]];
export default function Page() {
  return (
    <>
      <PageHero title="Harvest Boxes" text="Demo pricing. Set your own before launch." image="1488459716781-31db52582fe9" />
      <Section>
        <Title eyebrow="Plans" title="Choose your box" />
        <Grid>
          {plans.map(([name, price, who, list], i) => (
            <Reveal key={name} delay={i * 120} className="h-full">
              <div className={`flex h-full flex-col rounded-3xl p-8 transition hover:-translate-y-2 ${i === 1 ? "bg-ink text-sand shadow-2xl" : "bg-white ring-1 ring-ink/10"}`}>
                <h3 className="font-display text-2xl font-semibold">{name}</h3><p className="text-sm opacity-70">{who}</p>
                <p className="mt-4 font-display text-5xl font-bold text-clay">{price}<span className="text-sm opacity-70"> /week</span></p>
                <ul className="my-6 flex-1 space-y-2 text-sm">{list.map((x) => <li key={x}>✓ {x}</li>)}</ul>
                <Button href="/enquiry">Choose {name}</Button>
              </div>
            </Reveal>
          ))}
        </Grid>
      </Section>
      <Section className="bg-sand"><Faq /></Section>
    </>
  );
}

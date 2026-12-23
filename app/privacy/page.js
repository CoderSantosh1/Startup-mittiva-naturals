import Reveal from "@/components/Reveal";
import { PageHero, Section } from "@/components/ui";
export const metadata = { title: "Privacy Policy" };
const parts = [["What we collect","Details you type into our forms, such as name, phone and email."],["How we use it","To reply to your enquiry and to manage orders."],["Sharing","We do not sell personal details."],["Your choices","Ask us to update or delete your details at any time."]];
export default function Page() {
  return (
    <>
      <PageHero title="Privacy Policy" text="Placeholder text. Have it reviewed before going live." image="1550989460-0adf9ea622e2" />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          {parts.map(([h, p]) => (<Reveal key={h}><h2 className="font-display text-2xl font-semibold">{h}</h2><p className="mt-2 leading-relaxed text-ink/70">{p}</p></Reveal>))}
        </div>
      </Section>
    </>
  );
}

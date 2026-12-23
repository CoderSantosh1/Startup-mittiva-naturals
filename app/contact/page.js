import EnquiryForm from "@/components/EnquiryForm";
import Reveal from "@/components/Reveal";
import { PageHero, Section, Title } from "@/components/ui";
import { brand } from "@/lib/data";
export const metadata = { title: "Contact" };
export default function Page() {
  const info = [["📍", "Address", brand.address], ["📞", "Phone", brand.phone], ["✉️", "Email", brand.email], ["🕗", "Hours", "Mon–Sat, 8 am to 6 pm"]];
  return (
    <>
      <PageHero title="Contact Us" text="Visit, call or write. We like hearing from you." image="1500937386664-56d1dfef3854" />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Title center={false} eyebrow="Say hello" title="We are close to the fields" />
            <div className="mt-8 space-y-3">
              {info.map(([icon, label, value], i) => (
                <Reveal key={label} from="left" delay={i * 90} className="flex gap-4 rounded-2xl bg-sand p-4">
                  <span className="text-2xl">{icon}</span><span className="min-w-0 break-words"><b className="block">{label}</b><span className="text-sm text-ink/70">{value}</span></span>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal from="right"><EnquiryForm /></Reveal>
        </div>
      </Section>
    </>
  );
}

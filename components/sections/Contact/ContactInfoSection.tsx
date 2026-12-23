import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import type { ContactData } from "@/type/section";

export default function ContactInfoSection({ data }: { data: ContactData }) {
  return (
    <div>
      <Title center={false} eyebrow={data.tagline} title={data.title} />
      <div className="mt-8 space-y-3">
        {data.details.map(({ icon, label, value }, i) => (
          <Reveal key={label} from="left" delay={i * 90} className="flex gap-4 rounded-2xl bg-sand p-4">
            <span className="text-2xl">{icon}</span><span className="min-w-0 break-words"><b className="block">{label}</b><span className="text-sm text-ink/70">{value}</span></span>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

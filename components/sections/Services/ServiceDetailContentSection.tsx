import Link from "next/link";
import AboutStorySection from "@/components/sections/About/AboutStorySection";
import Reveal from "@/components/ui/Reveal";
import type { ServiceDetailSettingsData, ServiceItem, ServiceListingData } from "@/type/section";

interface Props {
  service: ServiceItem;
  listing: ServiceListingData;
  data: ServiceDetailSettingsData;
}

export default function ServiceDetailContentSection({ service, listing, data }: Props) {
  const story = { tagline: data.overviewLabel, title: `${service.title} ${data.titleSuffix}`, description: service.description, image: service.image, points: service.benefits, ctaText: data.enquireText, ctaUrl: data.enquireUrl };
  return (
    <AboutStorySection data={story}>
      <Reveal className="mt-14 flex flex-wrap justify-center gap-3">
        {listing.services.filter((x) => x.id !== service.id).map((x) => <Link key={x.id} href={`${listing.ui.detailBasePath}/${x.id}`} className="rounded-full bg-sand px-5 py-2.5 text-sm font-bold transition hover:bg-ink hover:text-sand">{x.title}</Link>)}
      </Reveal>
    </AboutStorySection>
  );
}

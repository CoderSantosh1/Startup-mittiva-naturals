import Link from "next/link";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import { sized } from "@/components/ui/img";
import type { ServiceListingData, ServicesOverviewData } from "@/type/section";

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";
const h2 = "font-display text-3xl font-semibold leading-tight sm:text-5xl";

export default function OurServicesSection({ data, listing }: { data: ServicesOverviewData; listing: ServiceListingData }) {
  return (
    <section className={`${wrap} py-16 sm:py-24`}>
      <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Label>{data.tagline}</Label>
          <h2 className={h2}>{data.title}</h2>
        </div>
        <Link href={data.viewAllUrl} className="font-bold text-clay underline underline-offset-8">{data.viewAllText}</Link>
      </Reveal>
      <Reveal className="flex flex-col gap-3 lg:h-[500px] lg:flex-row">
        {listing.services.map((s) => (
          <Link key={s.id} href={`${data.detailBasePath}/${s.id}`} className="group relative h-44 overflow-hidden rounded-3xl transition-all duration-700 lg:h-full lg:flex-1 lg:hover:flex-[3] lg:focus-visible:flex-[3]">
            <img src={sized(s.image, 900)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-deep/90 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-5 text-white">
              <span className="block font-display text-xl font-semibold">{s.title}</span>
              <span className="mt-1 inline-block text-sm text-marigold">{data.readMoreText}</span>
            </span>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}

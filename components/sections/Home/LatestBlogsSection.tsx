import Link from "next/link";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import { sized } from "@/components/ui/img";
import type { BlogListingData, HomeBlogData } from "@/type/section";

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";
const h2 = "font-display text-3xl font-semibold leading-tight sm:text-5xl";

export default function LatestBlogsSection({ data, listing }: { data: HomeBlogData; listing: BlogListingData }) {
  const [lead, ...rest] = listing.blogs;
  return (
    <section className="overflow-x-clip bg-sand py-16 sm:py-24">
      <div className={`${wrap} grid gap-8 lg:grid-cols-2`}>
        <Reveal from="left">
          <Link href={`${data.detailBasePath}/${lead.id}`} className="group relative block h-full min-h-80 overflow-hidden rounded-3xl">
            <img src={sized(lead.image, 1100)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep to-transparent p-6 pt-20 text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-marigold">{lead.category}</span>
              <span className="mt-1 block font-display text-2xl font-semibold sm:text-3xl">{lead.title}</span>
            </span>
          </Link>
        </Reveal>
        <div>
          <Reveal>
            <Label>{data.subtitle}</Label>
            <h2 className={h2}>{data.title}</h2>
          </Reveal>
          <div className="mt-6 divide-y divide-ink/15">
            {rest.map((p, i) => (
              <Reveal key={p.id} from="right" delay={i * 120}>
                <Link href={`${data.detailBasePath}/${p.id}`} className="group flex items-center gap-4 py-4">
                  <img src={sized(p.image, 300)} alt="" loading="lazy" className="h-24 w-24 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-40" />
                  <span className="min-w-0 flex-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-clay">{p.date}</span>
                    <span className="mt-1 block font-display text-lg font-semibold group-hover:text-clay sm:text-xl">{p.title}</span>
                  </span>
                  <span className="hidden text-2xl transition group-hover:translate-x-2 sm:block">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import { sized } from "@/components/ui/img";
import type { LatestProductsData, ProductCatalogData } from "@/type/section";

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";
const h2 = "font-display text-3xl font-semibold leading-tight sm:text-5xl";

export default function LatestProductsSection({ data, catalog }: { data: LatestProductsData; catalog: ProductCatalogData }) {
  const size = ["col-span-2 row-span-2", "col-span-2", "col-span-1", "col-span-1", "col-span-2 md:col-span-4"];
  return (
    <section className={`${wrap} py-16 sm:py-24`}>
      <Reveal className="mb-8 text-center">
        <Label center>{data.tagline}</Label>
        <h2 className={h2}>{data.title}</h2>
      </Reveal>
      <div className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 md:grid-cols-4">
        {catalog.products.map((p, i) => (
          <Reveal key={p.id} from="zoom" delay={i * 90} className={size[i]}>
            <Link href={`${data.detailBasePath}/${p.id}`} className="group relative block h-full overflow-hidden rounded-3xl">
              <img src={sized(p.image, i === 0 || i === 4 ? 1300 : 700)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute bottom-3 left-3 right-3 w-fit rounded-2xl bg-shell/95 px-4 py-2 transition group-hover:-translate-y-1">
                <span className="block font-display text-base font-semibold leading-tight sm:text-lg">{p.title}</span>
                <span className="text-xs font-bold text-clay">{p.price}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

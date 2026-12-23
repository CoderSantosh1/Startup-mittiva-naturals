import Link from "next/link";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import { sized } from "@/components/ui/img";
import type { ProductCatalogData, SectionHeadingData } from "@/type/section";

export default function CategoriesSection({ data, catalog }: { data: SectionHeadingData; catalog: ProductCatalogData }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16">
      <Reveal className="mb-9 text-center">
        <Label center>{data.tagline}</Label>
        <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">{data.title}</h2>
      </Reveal>
      <div className="grid grid-cols-2 gap-6 min-[500px]:grid-cols-3 md:grid-cols-5">
        {catalog.products.map((p, i) => (
          <Reveal key={p.id} from="zoom" delay={i * 90} className="last:col-span-2 min-[500px]:last:col-span-1">
            <Link href={`${catalog.ui.detailBasePath}/${p.id}`} className="group block text-center">
              <span className="mx-auto block aspect-square w-full max-w-44 rounded-full border-2 border-dashed border-clay/50 p-2 transition duration-500 group-hover:rotate-6 group-hover:border-clay">
                <img src={sized(p.image, 400)} alt="" loading="lazy" className="h-full w-full rounded-full object-cover" />
              </span>
              <span className="mt-3 block font-display text-lg font-semibold group-hover:text-clay">{p.title}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

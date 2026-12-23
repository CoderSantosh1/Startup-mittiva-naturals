import Link from "next/link";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import { sized } from "@/components/ui/img";
import type { SpecialOffersData } from "@/type/section";

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";
const h2 = "font-display text-3xl font-semibold leading-tight sm:text-5xl";
// look of the left and right banner
const styles = [{ tone: "bg-clay", from: "left" }, { tone: "bg-ink", from: "right" }] as const;

export default function SpecialOffersSection({ data }: { data: SpecialOffersData }) {
  return (
    <section className="overflow-x-clip">
      <Reveal className={`${wrap} mb-8 text-center`}>
        <Label center>{data.tagline}</Label>
        <h2 className={h2}>{data.title}</h2>
      </Reveal>
      <div className="grid md:grid-cols-2">
      {data.offers.map(({ title, desc, url, image }, i) => (
        <Reveal key={title} from={styles[i % 2].from}>
          <Link href={url} className={`group relative flex min-h-64 items-center overflow-hidden text-white sm:min-h-80 ${styles[i % 2].tone}`}>
            <img src={sized(image, 1100)} alt="" loading="lazy" className="absolute inset-y-0 right-0 h-full w-3/5 object-cover transition duration-700 group-hover:scale-110 [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)]" />
            <span className="relative w-1/2 pl-6 sm:pl-10">
              <span className="block font-display text-2xl font-semibold sm:text-4xl">{title}</span>
              <span className="mt-2 block text-sm text-white/85">{desc}</span>
              <span className="mt-5 inline-block rounded-full bg-sand px-5 py-2.5 text-sm font-bold text-ink transition group-hover:bg-marigold">{data.buttonText}</span>
            </span>
          </Link>
        </Reveal>
      ))}
      </div>
    </section>
  );
}

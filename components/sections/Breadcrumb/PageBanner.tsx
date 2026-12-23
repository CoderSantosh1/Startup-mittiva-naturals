import { Fragment } from "react";
import Link from "next/link";
import { sized } from "@/components/ui/img";
import type { PageBannerData } from "@/type/section";

export default function PageBanner({ data }: { data: PageBannerData }) {
  return (
    <section className="relative isolate overflow-hidden bg-deep text-sand">
      <img src={sized(data.backgroundImage, 1600)} alt={data.backgroundImageAlt} className="absolute inset-0 -z-10 h-full w-full animate-kenburns object-cover opacity-40" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-28">
        <p className="animate-rise text-sm text-marigold">
          {data.breadcrumbs.map((b, i) => (
            <Fragment key={b.label}>{i > 0 && " / "}{b.url ? <Link href={b.url}>{b.label}</Link> : b.label}</Fragment>
          ))}
        </p>
        <h1 className="mt-3 max-w-3xl animate-rise font-display text-4xl font-semibold leading-tight sm:text-6xl" style={{ animationDelay: "0.1s" }}>{data.title}</h1>
        {data.description && <p className="mt-4 max-w-xl animate-rise text-sand/85" style={{ animationDelay: "0.25s" }}>{data.description}</p>}
      </div>
    </section>
  );
}

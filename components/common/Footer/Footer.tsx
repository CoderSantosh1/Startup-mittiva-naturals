import Link from "next/link";
import Logo from "../Header/Logo";
import Reveal from "@/components/ui/Reveal";
import type { FooterData, HeaderData, LinkItem } from "@/type/section";

function Col({ title, links }: { title: string; links: LinkItem[] }) {
  return (
    <div>
      <h3 className="font-display text-lg text-marigold">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm text-sand/75">
        {links.map(({ label, url }) => (
          <li key={url}><Link href={url} className="inline-block transition hover:translate-x-1 hover:text-white">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer({ data, header }: { data: FooterData; header: HeaderData }) {
  return (
    <footer className="bg-deep text-sand">
      <Reveal className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light text={header.logoText} tagline={header.logoTagline} />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-sand/75">{data.description}</p>
        </div>
        <Col title={data.columnTitles.company} links={data.company} />
        <Col title={data.columnTitles.services} links={data.services} />
        <div className="text-sm text-sand/75">
          <h3 className="font-display text-lg text-marigold">{data.columnTitles.contact}</h3>
          <p className="mt-4">{data.contact.address}</p>
          <p className="mt-3">{data.contact.phone}</p>
          <p className="mt-1 break-all">{data.contact.email}</p>
        </div>
      </Reveal>
      <div className="border-t border-sand/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 pb-24 text-xs text-sand/60 sm:flex-row sm:pb-5 sm:pr-24">
          <span>
            {data.copyright}{" "}
            <a href={data.ownerUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-red-500">{data.ownerName}</a>
          </span>
          <span className="flex gap-5">{data.legalLinks.map(({ label, url }) => <Link key={url} href={url}>{label}</Link>)}</span>
        </div>
      </div>
    </footer>
  );
}

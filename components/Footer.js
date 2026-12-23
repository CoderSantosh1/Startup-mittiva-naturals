import Link from "next/link";
import Logo from "./Logo";
import Reveal from "./Reveal";
import { brand, services } from "@/lib/data";

const company = [["About", "/about"], ["Our Process", "/process"], ["Sustainability", "/sustainability"], ["Team", "/team"], ["Testimonials", "/testimonials"], ["Harvest Boxes", "/boxes"], ["FAQ", "/faq"]];

function Col({ title, links }) {
  return (
    <div>
      <h3 className="font-display text-lg text-marigold">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm text-sand/75">
        {links.map(([label, href]) => (
          <li key={href}><Link href={href} className="inline-block transition hover:translate-x-1 hover:text-white">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-deep text-sand">
      <Reveal className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-sand/75">Good food begins below ground. We grow, advise and deliver with the soil in mind.</p>
        </div>
        <Col title="Company" links={company} />
        <Col title="Services" links={services.map((s) => [s.title, `/services/${s.slug}`])} />
        <div className="text-sm text-sand/75">
          <h3 className="font-display text-lg text-marigold">Visit us</h3>
          <p className="mt-4">{brand.address}</p>
          <p className="mt-3">{brand.phone}</p>
          <p className="mt-1 break-all">{brand.email}</p>
        </div>
      </Reveal>
      <div className="border-t border-sand/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 pb-24 text-xs text-sand/60 sm:flex-row sm:pb-5 sm:pr-24">
        <span>
          © 2026 Mittiva Naturals. All rights reserved by{" "}
          <a
            href="https://www.lestow.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition-colors"
          >
            Lestow
          </a>
        </span>          
        <span className="flex gap-5"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></span>
        </div>
      </div>
    </footer>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import type { HeaderData, NavigationItem } from "@/type/section";

function Chevron({ open, className = "h-4 w-4" }: { open: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function Header({ data }: { data: HeaderData }) {
  const nav = data.navigation;
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState<string | null>(null); // open desktop dropdown
  const [section, setSection] = useState<string | null>(null); // open mobile group

  useEffect(() => { setOpen(false); setMenu(null); setSection(null); }, [path]);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const active = (n: NavigationItem) => (n.dropdownItems ? n.dropdownItems.some((c) => path === c.url) : path === n.url);

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-deep text-xs text-sand/80 md:block">
        <div className="mx-auto flex max-w-7xl justify-between px-6 py-2">
          <span>{data.contactEmail} · {data.contactPhone}</span>
          <span>{data.topBarText}</span>
        </div>
      </div>
      <div className={`bg-shell/95 backdrop-blur transition-shadow ${solid ? "shadow-lg shadow-ink/10" : ""}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href={data.logoUrl} aria-label={data.logoAlt}><Logo text={data.logoText} tagline={data.logoTagline} /></Link>
          <nav className="hidden items-center lg:flex" onKeyDown={(e) => e.key === "Escape" && setMenu(null)}>
            {nav.map((n, i) => (
              <div key={n.label} className="relative" onMouseEnter={() => setMenu(n.dropdownItems ? n.label : null)} onMouseLeave={() => setMenu(null)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setMenu(null)}>
                <div className={`flex items-center rounded-full text-sm font-semibold transition-colors ${active(n) ? "bg-sand text-clay" : "hover:text-clay"}`}>
                  <Link href={n.url} onClick={() => setMenu(null)} className={`py-2 ${n.dropdownItems ? "pl-2.5 xl:pl-3.5" : "px-2.5 xl:px-3.5"}`}>{n.label}</Link>
                  {n.dropdownItems && (
                    <button onClick={() => setMenu(menu === n.label ? null : n.label)} aria-expanded={menu === n.label} aria-label={`${n.label} submenu`} className="py-2 pl-1 pr-2 xl:pr-3">
                      <Chevron open={menu === n.label} className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                {n.dropdownItems && (
                  <div className={`absolute top-full w-64 pt-3 transition-all duration-300 ${i >= nav.length - 2 ? "right-0" : "left-0"} ${menu === n.label ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"}`}>
                    <ul className="overflow-hidden rounded-2xl border-t-4 border-clay bg-white p-2 shadow-2xl shadow-ink/15">
                      {n.dropdownItems.map((c) => (
                        <li key={c.url}>
                          <Link href={c.url} onClick={() => setMenu(null)} className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition-all hover:bg-sand hover:pl-6 hover:text-clay ${path === c.url ? "bg-sand text-clay" : ""}`}>{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <Link href={data.ctaUrl} className="hidden whitespace-nowrap rounded-full bg-clay px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-ink xl:block">
            {data.ctaText}
          </Link>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="grid h-11 w-11 place-items-center rounded-full bg-ink lg:hidden">
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-sand transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-sand transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-sand transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
        {open && (
          <nav className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-ink/10 px-4 pb-6 pt-2 lg:hidden">
            {nav.map((n, i) => (
              <div key={n.label} className="animate-rise border-b border-ink/5" style={{ animationDelay: `${i * 50}ms` }}>
                <div className="flex items-center justify-between">
                  <Link href={n.url} onClick={() => setOpen(false)} className={`flex-1 py-3.5 font-display text-xl ${active(n) ? "text-clay" : ""}`}>{n.label}</Link>
                  {n.dropdownItems && (
                    <button onClick={() => setSection(section === n.label ? null : n.label)} aria-expanded={section === n.label} aria-label={`${n.label} submenu`} className="grid h-11 w-11 place-items-center rounded-full bg-sand text-clay">
                      <Chevron open={section === n.label} className="h-5 w-5" />
                    </button>
                  )}
                </div>
                {n.dropdownItems && (
                  <div className={`grid transition-all duration-500 ${section === n.label ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                    <ul className="overflow-hidden">
                      {n.dropdownItems.map((c) => (
                        <li key={c.url}>
                          <Link href={c.url} onClick={() => setOpen(false)} className={`block border-l-2 py-2.5 pl-4 text-sm font-semibold ${path === c.url ? "border-clay text-clay" : "border-sand"}`}>{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
            <Link href={data.ctaUrl} onClick={() => setOpen(false)} className="mt-5 block rounded-full bg-clay py-3.5 text-center font-bold text-white">{data.ctaText}</Link>
          </nav>
        )}
      </div>
    </header>
  );
}

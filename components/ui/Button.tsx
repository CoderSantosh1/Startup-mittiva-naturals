import Link from "next/link";
import type { ReactNode } from "react";

const tones = {
  clay: "bg-clay text-white hover:bg-ink",
  ink: "bg-ink text-sand hover:bg-clay",
  light: "bg-sand text-ink hover:bg-marigold",
  ghost: "border border-sand/50 text-sand hover:bg-sand hover:text-ink",
};

export default function Button({ href, children, tone = "clay" }: { href: string; children: ReactNode; tone?: keyof typeof tones }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-bold transition hover:-translate-y-0.5 ${tones[tone]}`}>
      {children}<span className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}

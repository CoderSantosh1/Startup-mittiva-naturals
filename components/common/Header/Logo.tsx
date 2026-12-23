export default function Logo({ text, tagline, light = false }: { text: string; tagline: string; light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0" aria-hidden="true">
        <path d="M24 2C37 2 46 11 46 24S37 46 24 46 2 37 2 24 11 2 24 2Z" fill={light ? "#f6efe3" : "#0f3b3a"} />
        <circle cx="24" cy="21" r="8" fill="#eaa33a" />
        <path d="M5 30c11-7 27-7 38 0M9 37c9-5 21-5 30 0" stroke="#c4553a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M24 28V15m0 6c-4 0-7-2-8-6 5-1 8 2 8 6Zm0-3c4 0 7-2 8-6-5-1-8 2-8 6Z" stroke="#0f3b3a" strokeWidth="1.8" fill="#4f8a5b" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-2xl font-bold ${light ? "text-sand" : "text-ink"}`}>{text}</span>
        <span className="block text-[10px] font-bold uppercase tracking-[0.32em] text-clay">{tagline}</span>
      </span>
    </span>
  );
}

import type { ReactNode } from "react";

/* small section name shown above each home heading */
export default function Label({ children, center, light }: { children: ReactNode; center?: boolean; light?: boolean }) {
  const tone = light ? "text-marigold" : "text-clay";
  return (
    <p className={`mb-3 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.22em] sm:text-sm ${center ? "justify-center" : ""} ${tone}`}>
      {center && <span className="h-0.5 w-10 bg-current sm:w-16" />}
      <span aria-hidden="true">🌿</span>
      {children}
      <span className="h-0.5 w-10 bg-current sm:w-16" />
    </p>
  );
}

import type { ReactNode } from "react";

export default function Grid({ children, cols = "lg:grid-cols-3" }: { children: ReactNode; cols?: string }) {
  return <div className={`mt-12 grid gap-6 sm:grid-cols-2 ${cols}`}>{children}</div>;
}

"use client";
import { useEffect, useState, type ReactNode } from "react";


const round = "grid h-10 w-10 place-items-center rounded-full text-white sm:h-12 sm:w-12 shadow-xl transition hover:scale-110";

function Icon({ children, className = "h-6 w-6" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
const handset = "M6.6 3.5h2.6l1.4 4.2-1.9 1.3a11 11 0 0 0 6.3 6.3l1.3-1.9 4.2 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z";

export default function Floating({ phone }: { phone: string }) {
  const digits = phone.replace(/\D/g, "");
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setShow(scrollY > 500);
      setProgress(max > 0 ? scrollY / max : 0);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <div className="fixed left-0 top-0 z-50 h-1 bg-marigold" style={{ width: `${progress * 100}%` }} />
      <div className="fixed bottom-3 left-2 z-30 flex flex-col gap-2 sm:bottom-5 sm:left-4 sm:gap-3">
        <a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`${round} bg-[#25d366]`}>
          <Icon className="h-6 w-6 sm:h-7 sm:w-7">
            <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.3A9 9 0 1 0 12 3Z" />
            <path d="M9 8.2c.3 3.4 3.4 6.5 6.8 6.8l.9-1.6-2.3-1.1-.9 1c-1.3-.5-2.3-1.5-2.8-2.8l1-.9-1.1-2.3Z" fill="currentColor" stroke="none" />
          </Icon>
        </a>
        <a href={`tel:+${digits}`} aria-label="Call us" className={`${round} bg-ink`}>
          <Icon><path d={handset} /></Icon>
        </a>
      </div>
      <button onClick={() => scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" tabIndex={show ? 0 : -1} className={`fixed bottom-3 right-2 z-30 sm:bottom-5 sm:right-4 ${round} bg-clay ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
        <Icon><path d="M12 19V5m-6 6 6-6 6 6" /></Icon>
      </button>
    </>
  );
}

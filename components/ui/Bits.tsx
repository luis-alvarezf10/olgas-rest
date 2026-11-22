"use client";

import { useEffect } from "react";

/* Cinta discreta: serif itálica, giro lento y lineal */
export function Ribbon() {
  const items = ["Masa de fermentación lenta", "Horno de leña", "Recetas de familia", "Ingredientes de temporada"];
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden>
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className="px-8 font-serif text-xl italic text-cream/85 md:text-2xl">{t}</span>
          <svg width="6" height="6" viewBox="0 0 6 6" className="text-cream/40"><circle cx="3" cy="3" r="3" fill="currentColor" /></svg>
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative overflow-hidden border-y border-forest-line py-5">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="flex w-max animate-marquee">
        {row}
        {row}
      </div>
    </div>
  );
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ lerp: 0.12 });
      (window as unknown as { __lenis?: unknown }).__lenis = lenis;
      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);
  return null;
}

/* Iconos de trazo uniforme (1.5px) */
const paths = {
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  phone: "M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  chat: "M4 20l1.3-3.9A8 8 0 1 1 8 19.1L4 20Z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  bag: "M5 8h14l-1.2 12H6.2L5 8Zm4 0V6a3 3 0 0 1 6 0v2",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6 6 18",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01",
  facebook: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v7h4v-7h3l1-4h-4V8Z",
  tiktok: "M15 3c.5 2.5 2 4 5 4v3.5c-2 0-3.6-.6-5-1.6V15a6 6 0 1 1-6-6v3.5a2.5 2.5 0 1 0 2.5 2.5V3Z",
} as const;

export function Icon({ name, size = 18, className = "" }: { name: keyof typeof paths; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}

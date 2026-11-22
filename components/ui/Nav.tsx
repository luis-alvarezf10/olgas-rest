"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { whatsappLink } from "@/data/menu";
import { Icon } from "@/components/ui/Bits";

const links = [
  ["La carta", "/menu"],
  ["Arma la tuya", "/#arma"],
  ["Historia", "/#historia"],
  ["Visítanos", "/#visitanos"],
] as const;

/* Estrella de cuatro puntas, el adorno dorado de la marca */
export function Star({ size = 10, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" className={className} aria-hidden>
      <path d="M5 0 Q5.6 4.4 10 5 Q5.6 5.6 5 10 Q4.4 5.6 0 5 Q4.4 4.4 5 0Z" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppGlyph({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.3l-4.5 1.2Z" />
      <path d="M9 8.2c.3-.6.6-.6.9-.6h.6c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5.5.9 1.2 1.6 2.1 2.1.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5v.5c0 .4-.3 1-.9 1.2-.8.3-2.3.2-4.3-1.3-1.7-1.3-2.6-2.9-2.9-3.8-.2-.8 0-1.6.3-2.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="relative z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-cream/10 px-5 py-5 md:px-10">
        <Link href="/" aria-label="Olga's, inicio" className="block">
          <Image src="/olgas-logo.webp" alt="Olga's" width={1506} height={844} priority className="h-10 w-auto md:h-12" />
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {links.map(([l, h], i) => {
            const current = h === path;
            return (
              <span key={h} className="flex items-center gap-7">
                {i > 0 && <Star className="text-gold" />}
                <Link
                  href={h}
                  aria-current={current ? "page" : undefined}
                  className={`font-serif text-[1.3rem] font-medium transition-colors duration-200 hover:text-cream ${
                    current ? "text-cream underline decoration-gold decoration-1 underline-offset-[10px]" : "text-cream/90"
                  }`}
                >
                  {l}
                </Link>
              </span>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("¡Hola Olga's! Quisiera hacer un pedido.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn hidden border-2 border-cream/90 !px-7 !py-2.5 !text-base font-semibold text-cream hover:bg-cream hover:text-forest sm:inline-flex"
          >
            Pedir
          </a>
          <button
            className="grid h-11 w-11 place-items-center rounded-full text-cream md:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="absolute inset-x-0 top-full border-y border-forest-line bg-forest-deep px-5 py-4 md:hidden" aria-label="Principal móvil">
          {links.map(([l, h]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} className="block py-3 font-serif text-2xl italic text-cream">
              {l}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

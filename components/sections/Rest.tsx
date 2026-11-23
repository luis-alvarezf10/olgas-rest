"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Bits";
import { ADDRESS_FULL, MAP_DIRECTIONS, MAP_EMBED, PHONE, whatsappLink } from "@/data/menu";

function useOpenNow() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    // Hora local de Lechería (America/Caracas), sin importar desde dónde se visite
    const h = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hour12: false, timeZone: "America/Caracas" }).format(new Date())) % 24;
    setOpen(h >= 12 && h < 23);
  }, []);
  return open;
}

export function Visit() {
  const open = useOpenNow();
  return (
    <section id="visitanos" data-hide-sticky className="scroll-mt-6 border-t border-forest-line">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 md:px-10 md:py-36 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="text-balance font-display text-6xl leading-[0.9] md:text-[5.5rem]">Visítanos</h2>
          {open !== null && (
            <p className="mt-6 inline-flex items-center gap-2.5 text-sm text-cream">
              <span className={`h-2 w-2 rounded-full ${open ? "bg-cream" : "bg-cream/30"}`} />
              {open ? "Abierto ahora" : "Cerrado por ahora · abrimos a las 12:00"}
            </p>
          )}

          <dl className="mt-10 divide-y divide-forest-line border-y border-forest-line">
            {[
              ["Dirección", ADDRESS_FULL],
              ["Horario", "Lunes a domingo, de 12:00 a 23:00"],
              ["Reservaciones", PHONE],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 py-5">
                <dt className="text-sm text-cream-dim">{k}</dt>
                <dd className="font-serif text-xl">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="btn-solid">
              <Icon name="pin" size={16} /> Cómo llegar
            </a>
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="btn-line">
              <Icon name="phone" size={16} /> Llamar
            </a>
            <a href={whatsappLink("¡Hola Olga's! Quisiera reservar una mesa.")} target="_blank" rel="noopener noreferrer" className="btn-line">
              <Icon name="chat" size={16} /> Reservar por WhatsApp
            </a>
          </div>
        </div>

        {/* Mapa real de Google Maps */}
        <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-forest-line bg-forest-deep lg:min-h-[460px]">
          <iframe
            src={MAP_EMBED}
            title="Mapa de ubicación de Olga's en Google Maps"
            className="absolute inset-0 h-full w-full border-0 [filter:saturate(0.85)_contrast(1.02)]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer data-hide-sticky className="bg-forest-deep">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Image src="/olgas-logo.webp" alt="Olga's" width={1506} height={844} sizes="320px" className="h-auto w-[min(60vw,300px)]" />
            <p className="mt-3 font-serif text-xl italic text-cream-dim">Pizzería artesanal · desde el horno de leña</p>
          </div>
          <div className="flex gap-2">
            {(
              [
                ["Instagram", "instagram"],
                ["Facebook", "facebook"],
                ["TikTok", "tiktok"],
              ] as const
            ).map(([n, icon]) => (
              <a
                key={n}
                href="#"
                aria-label={n}
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream transition-colors duration-200 hover:border-cream"
              >
                <Icon name={icon} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-forest-line pt-6 text-[13px] text-cream-dim sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Olga&rsquo;s Pizzería</p>
          <p>Propuesta de diseño · contenido de muestra</p>
        </div>
      </div>
    </footer>
  );
}

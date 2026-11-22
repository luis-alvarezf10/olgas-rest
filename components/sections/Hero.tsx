"use client";

import Image from "next/image";
import { whatsappLink } from "@/data/menu";
import { Icon } from "@/components/ui/Bits";
import { Nav, Star, WhatsAppGlyph } from "@/components/ui/Nav";

/* "PIZZERÍA ARTESANAL" en arco, con el adorno de tomate y albahaca */
function ArcLabel() {
  return (
    <div className="relative w-[min(78vw,330px)]" aria-hidden>
      <svg viewBox="0 0 330 74" className="w-full">
        <defs>
          <path id="arc" d="M18 70 Q165 -18 312 70" />
        </defs>
        <text fill="#EFE5D3" fontSize="19" letterSpacing="5.5" fontFamily="var(--font-serif)" fontWeight="500">
          <textPath href="#arc" startOffset="50%" textAnchor="middle">
            PIZZERÍA ARTESANAL
          </textPath>
        </text>
      </svg>
      <Image
        src="/hero-ornament.webp"
        alt=""
        width={181}
        height={52}
        className="absolute left-1/2 top-[66%] h-auto w-[44%] -translate-x-1/2"
      />
    </div>
  );
}

/* Sello "Horno de leña" con borde ondulado */
function OvenSeal({ className = "" }: { className?: string }) {
  const bumps = Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2;
    return [Math.round((80 + Math.cos(a) * 66) * 10) / 10, Math.round((80 + Math.sin(a) * 66) * 10) / 10];
  });
  return (
    <svg viewBox="0 0 160 160" className={className} role="img" aria-label="Horno de leña">
      <g fill="#F1DDB4">
        <circle cx="80" cy="80" r="66" />
        {bumps.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="9" />
        ))}
      </g>
      <circle cx="80" cy="80" r="56" fill="none" stroke="#17392C" strokeWidth="1.2" strokeDasharray="2 4" opacity=".5" />
      <defs>
        <path id="seal-top" d="M34 84 A46 46 0 0 1 126 84" />
        <path id="seal-bottom" d="M30 86 A50 50 0 0 0 130 86" />
      </defs>
      <text fill="#17392C" fontSize="19" fontWeight="700" letterSpacing="3.5" fontFamily="var(--font-sans)">
        <textPath href="#seal-top" startOffset="50%" textAnchor="middle">HORNO</textPath>
      </text>
      <text fill="#17392C" fontSize="19" fontWeight="700" letterSpacing="3.5" fontFamily="var(--font-sans)">
        <textPath href="#seal-bottom" startOffset="50%" textAnchor="middle">DE LEÑA</textPath>
      </text>
      <circle cx="40" cy="92" r="2" fill="#17392C" />
      <circle cx="120" cy="92" r="2" fill="#17392C" />
      <path
        d="M80 58c3 8 12 12 12 24a12 12 0 0 1-24 0c0-6 3-9 6-12 0 5 2 8 5 8 0-8-5-12 1-20Z"
        fill="#C8442A"
      />
      <path d="M80 78c2 4 5 6 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10Z" fill="#E2A746" />
    </svg>
  );
}

function Steam() {
  return (
    <svg viewBox="0 0 200 160" className="pointer-events-none absolute right-[14%] top-[-4%] w-[34%]" aria-hidden>
      <defs>
        <filter id="soft"><feGaussianBlur stdDeviation="3.5" /></filter>
      </defs>
      <g fill="none" stroke="#EFE5D3" strokeWidth="7" strokeLinecap="round" filter="url(#soft)">
        <path className="animate-steam" d="M60 150 C40 120 80 100 60 70 C45 48 70 30 62 10" />
        <path className="animate-steam [animation-delay:2s]" d="M105 150 C88 118 125 98 104 66 C90 44 112 26 106 6" />
        <path className="animate-steam [animation-delay:4s]" d="M148 150 C132 122 165 104 146 76 C134 58 152 40 146 22" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden" aria-label="Inicio">
      <Nav />

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 py-10 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-6 lg:py-4">
        <div className="relative z-10 flex flex-col items-start">
          <div className="rise">
            <ArcLabel />
          </div>
          <h1 className="rise mt-1" style={{ animationDelay: "60ms" }}>
            <Image
              src="/olgas-logo.webp"
              alt="Olga's"
              width={1506}
              height={844}
              priority
              sizes="(min-width: 1024px) 440px, 80vw"
              className="h-auto w-[min(80vw,440px)]"
            />
          </h1>
          <p
            className="rise mt-5 max-w-[22ch] font-serif text-[clamp(2rem,3vw,2.75rem)] italic leading-[1.08] text-cream"
            style={{ animationDelay: "120ms" }}
          >
            Pizza de horno de leña,<br className="hidden sm:block" /> con las recetas de siempre.
          </p>
          <div className="rise mt-5 flex items-center gap-3 text-gold" style={{ animationDelay: "160ms" }} aria-hidden>
            <span className="h-px w-24 bg-gold/80" />
            <Star size={14} />
            <span className="h-px w-24 bg-gold/80" />
          </div>
          <p className="rise mt-5 max-w-[44ch] text-[17px] leading-relaxed text-cream/90" style={{ animationDelay: "200ms" }}>
            Masa de fermentación lenta, tomate San Marzano y mozzarella fresca. Una mesa para quedarse.
          </p>
          <div className="rise mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row" style={{ animationDelay: "240ms" }}>
            <a
              href="/menu"
              className="btn bg-gradient-to-b from-[#F8E8C2] to-[#E7C27C] !px-8 !py-4 text-[17px] font-semibold text-forest shadow-[0_8px_20px_-6px_rgba(0,0,0,0.45)] hover:brightness-105"
            >
              Ver la carta <Icon name="arrow" size={18} />
            </a>
            <a
              href={whatsappLink("¡Hola Olga's! Quisiera hacer un pedido.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-2 border-cream/80 !px-8 !py-4 text-[17px] font-semibold text-cream hover:border-cream hover:bg-cream/5"
            >
              <WhatsAppGlyph /> Pedir por WhatsApp
            </a>
          </div>
        </div>

        <div className="rise relative mx-auto w-full max-w-[640px]" style={{ animationDelay: "200ms", animationDuration: "1300ms" }}>
          {/* Forma orgánica de fondo */}
          <svg viewBox="0 0 600 560" className="absolute inset-[-16%_-6%_4%_-14%]" preserveAspectRatio="none" aria-hidden>
            <path
              d="M120 470C30 420 10 300 60 200 115 90 250 30 380 50c120 18 210 110 200 230-10 130-120 220-250 230-80 6-150-5-210-40Z"
              fill="#1F4838"
            />
          </svg>
          <Steam />
          <Image
            src="/hero-pizza.webp"
            alt="Pizza margarita recién salida del horno de leña, con albahaca y aceitunas"
            width={753}
            height={570}
            priority
            sizes="(min-width: 1024px) 640px, 92vw"
            className="relative h-auto w-full drop-shadow-[0_30px_40px_rgba(5,20,14,0.55)]"
          />
          <OvenSeal className="absolute left-[-2%] top-[-8%] w-[22%] min-w-[96px] drop-shadow-[0_8px_14px_rgba(5,20,14,0.4)]" />
        </div>
      </div>

      <div className="border-t border-cream/10">
        <dl className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-5 py-6 text-[15px] text-cream/90 sm:grid-cols-3 sm:gap-0 md:px-10">
          {(
            [
              ["clock", "Horario", "Todos los días · 12:00 – 23:00"],
              ["pin", "Dirección", "Av. del Bosque 142, Col. Italia"],
              ["phone", "Teléfono", "Reservaciones +52 55 0000 0000"],
            ] as const
          ).map(([icon, label, value], i) => (
            <div key={label} className={`flex items-center gap-3 sm:justify-center ${i > 0 ? "sm:border-l sm:border-cream/15" : ""}`}>
              <Icon name={icon} size={22} />
              <dt className="sr-only">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Bits";

const StoryScene = dynamic(() => import("@/components/three/StoryScene"), { ssr: false, loading: () => null });

const steps = [
  { label: "La masa", title: "Empieza con la masa", body: "Reposa sin prisa y se estira a mano, como lo hacía Olga en su cocina." },
  { label: "El tomate", title: "Tomate San Marzano", body: "Apenas sazonado, para que sepa a tomate de verdad." },
  { label: "La mozzarella", title: "Mozzarella fresca", body: "En trozos generosos que se funden despacio." },
  { label: "Los ingredientes", title: "Lo que tú elijas", body: "Albahaca, champiñones, aceitunas, pepperoni. Cada pieza en su lugar." },
  { label: "El horno", title: "Al horno de leña", body: "Fuego vivo: el borde se infla, se dora y toma ese tostado que no se imita." },
  { label: "A tu mesa", title: "Recién salida, a tu mesa", body: "Caliente, crujiente por fuera y suave por dentro. Solo falta que llegues." },
];

export default function Process() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const fill = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);

  // Avance 0→1 mientras la sección está fijada en pantalla
  useEffect(() => {
    const el = section.current!;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    let raf = 0;
    let last = -1;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      progress.current = p;
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;
      const s = Math.min(steps.length - 1, Math.floor(p * steps.length));
      if (s !== last) {
        last = s;
        setStep(s);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const jump = (i: number) => {
    const el = section.current!;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + total * ((i + 0.5) / steps.length), behavior: "smooth" });
  };

  return (
    <section ref={section} data-hide-sticky aria-label="Del horno a tu mesa" className="relative h-[600svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_55%,#21493A_0%,transparent_60%)]" />

        {/* Escena 3D */}
        <div className="absolute inset-0">
          <StoryScene progress={progress} active={visible} />
        </div>

        {/* Texto de cada etapa */}
        <div className="absolute inset-x-0 bottom-0 px-5 pb-[max(2rem,env(safe-area-inset-bottom))] md:inset-y-0 md:left-0 md:right-auto md:flex md:w-[38%] md:items-center md:pb-0 md:pl-10 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
          <div className="relative min-h-[11rem] w-full md:min-h-[16rem]">
            {steps.map((s, i) => (
              <div
                key={s.label}
                aria-hidden={i !== step}
                className={`absolute inset-x-0 bottom-0 md:bottom-auto md:top-0 transition-[opacity,transform,filter] duration-500 ease-out ${
                  i === step ? "translate-y-0 opacity-100 blur-0" : "pointer-events-none translate-y-3 opacity-0 blur-[3px]"
                }`}
              >
                <p className="font-serif text-lg italic text-gold">{s.label}</p>
                <h2 className="mt-2 text-balance font-display text-[2.6rem] leading-[0.95] md:text-[3.6rem]">{s.title}</h2>
                <p className="mt-4 max-w-[34ch] text-[17px] leading-relaxed text-cream/85">{s.body}</p>
                {i === steps.length - 1 && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="/menu" className="btn-solid">
                      Ver la carta <Icon name="arrow" size={16} />
                    </a>
                    <a href="#arma" className="btn-line">
                      Arma la tuya
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recorrido (como el "route rail" de scroll-world) */}
        <nav aria-label="Etapas" className="absolute right-6 top-1/2 hidden -translate-y-1/2 lg:right-10 lg:block">
          <div className="relative pl-6">
            <span className="absolute bottom-2 left-[3px] top-2 w-px bg-cream/15" />
            <span ref={fill} className="absolute bottom-2 left-[3px] top-2 w-px origin-top bg-gold" style={{ transform: "scaleY(0)" }} />
            <ul className="space-y-5">
              {steps.map((s, i) => (
                <li key={s.label}>
                  <button
                    onClick={() => jump(i)}
                    className={`relative text-left text-sm transition-colors duration-200 ${i === step ? "text-cream" : "text-cream/45 hover:text-cream/80"}`}
                  >
                    <span
                      className={`absolute -left-[26px] top-1/2 h-[9px] w-[9px] -translate-y-1/2 rounded-full border transition-colors duration-200 ${
                        i <= step ? "border-gold bg-gold" : "border-cream/40 bg-forest"
                      }`}
                    />
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Indicador para empezar a bajar */}
        <p
          className={`absolute left-1/2 top-6 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-cream/50 transition-opacity duration-300 md:top-auto md:bottom-8 ${step === 0 ? "opacity-100" : "opacity-0"}`}
        >
          Desliza para hornearla
        </p>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { MAX_TOPPINGS, masas, salsas, tamanos, toppings as allToppings, whatsappLink, type ToppingId } from "@/data/menu";
import { Icon } from "@/components/ui/Bits";
import PhotoPizza from "@/components/sections/PhotoPizza";

const STEPS = [
  { id: "tamano", label: "Tamaño", title: "Elige tu tamaño" },
  { id: "masa", label: "Masa", title: "Elige tu masa" },
  { id: "salsa", label: "Salsa", title: "Elige tu salsa" },
  { id: "ingredientes", label: "Ingredientes", title: "Agrega ingredientes" },
] as const;

function Check({ on, className = "" }: { on: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${className} ${
        on ? "border-forest bg-forest text-cream" : "border-forest/25 text-transparent"
      }`}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 6.2 5 8.5l4.5-5" />
      </svg>
    </span>
  );
}

/* Tarjeta de opción única (tamaño, masa, salsa) */
function Option({ label, detail, extra, on, onClick }: { label: string; detail?: string; extra?: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onClick}
      className={`flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-[background-color,border-color,transform] duration-200 active:scale-[0.99] ${
        on ? "border-forest bg-forest/[0.07]" : "border-forest/15 bg-[#F7F0E2] hover:border-forest/40"
      }`}
    >
      <span className="flex-1">
        <span className="block font-serif text-[1.45rem] leading-tight text-forest">{label}</span>
        {detail && <span className="mt-0.5 block text-sm text-forest/65">{detail}</span>}
      </span>
      {extra && <span className="text-sm tabular-nums text-forest/70">{extra}</span>}
      <Check on={on} />
    </button>
  );
}

export default function Builder() {
  const [step, setStep] = useState(0);
  const [tamano, setTamano] = useState<(typeof tamanos)[number]["id"]>("mediana");
  const [masa, setMasa] = useState<(typeof masas)[number]["id"]>("clasica");
  const [salsa, setSalsa] = useState<(typeof salsas)[number]["id"]>("tradicional");
  const [tops, setTops] = useState<ToppingId[]>(["albahaca", "champinones", "extra-queso"]);

  const t = tamanos.find((x) => x.id === tamano)!;
  const m = masas.find((x) => x.id === masa)!;
  const s = salsas.find((x) => x.id === salsa)!;
  const total = useMemo(
    () => t.base + m.price + tops.reduce((acc, id) => acc + (allToppings.find((x) => x.id === id)?.price ?? 0), 0),
    [t, m, tops]
  );
  const topLabels = tops.map((id) => allToppings.find((x) => x.id === id)?.label).filter(Boolean) as string[];

  const toggle = (id: ToppingId) =>
    setTops((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= MAX_TOPPINGS ? cur : [...cur, id]));

  const order = whatsappLink(
    `¡Hola Olga's! Quisiera esta pizza:\n• Tamaño: ${t.label}\n• Masa: ${m.label}\n• Salsa: ${s.label}\n• Ingredientes: ${
      topLabels.join(", ") || "sin ingredientes extra"
    }\nTotal: $${total}`
  );

  const last = step === STEPS.length - 1;

  return (
    <section id="arma" data-hide-sticky className="scroll-mt-6 bg-cream text-forest">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <div className="max-w-2xl">
          <h2 className="font-display text-6xl leading-[0.9] md:text-[5.5rem]">Arma la tuya</h2>
          <p className="mt-5 font-serif text-xl italic text-forest/80">Tú eliges los ingredientes. Nosotros ponemos el horno de leña.</p>
        </div>

        {/* Progreso: cada paso ya visitado se puede volver a abrir */}
        <ol className="mt-10 grid grid-cols-4 gap-2 md:gap-3" aria-label="Pasos">
          {STEPS.map((st, i) => (
            <li key={st.id}>
              <button
                type="button"
                onClick={() => i <= step && setStep(i)}
                disabled={i > step}
                aria-current={i === step ? "step" : undefined}
                className="group w-full text-left disabled:cursor-default"
              >
                <span className="block h-1 overflow-hidden rounded-full bg-forest/15">
                  <span
                    className="block h-full origin-left rounded-full bg-forest transition-transform duration-500 ease-out"
                    style={{ transform: `scaleX(${i <= step ? 1 : 0})` }}
                  />
                </span>
                <span className={`mt-2 block truncate text-xs md:text-sm ${i === step ? "font-semibold text-forest" : i < step ? "text-forest/70 group-hover:text-forest" : "text-forest/40"}`}>
                  {i + 1}. {st.label}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          {/* Paso actual */}
          <div className="order-2 lg:order-1">
            <p className="text-xs uppercase tracking-[0.2em] text-forest/55">
              Paso {step + 1} de {STEPS.length}
            </p>
            <h3 className="mt-2 font-display text-[2.2rem] leading-none">{STEPS[step].title}</h3>

            <div key={step} className="step-in mt-6">
              {step === 0 && (
                <div role="radiogroup" aria-label="Tamaño" className="space-y-3">
                  {tamanos.map((x) => (
                    <Option key={x.id} label={x.label} detail={x.detail} extra={`$${x.base}`} on={tamano === x.id} onClick={() => setTamano(x.id)} />
                  ))}
                </div>
              )}
              {step === 1 && (
                <div role="radiogroup" aria-label="Masa" className="space-y-3">
                  {masas.map((x) => (
                    <Option key={x.id} label={x.label} detail={x.detail} extra={x.price ? `+$${x.price}` : undefined} on={masa === x.id} onClick={() => setMasa(x.id)} />
                  ))}
                </div>
              )}
              {step === 2 && (
                <div role="radiogroup" aria-label="Salsa" className="space-y-3">
                  {salsas.map((x) => (
                    <Option key={x.id} label={x.label} detail={x.detail} on={salsa === x.id} onClick={() => setSalsa(x.id)} />
                  ))}
                </div>
              )}
              {step === 3 && (
                <>
                  <p className="mb-4 text-sm text-forest/70" aria-live="polite">
                    {tops.length} de {MAX_TOPPINGS} elegidos
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {allToppings.map((x) => {
                      const on = tops.includes(x.id);
                      const disabled = !on && tops.length >= MAX_TOPPINGS;
                      return (
                        <button
                          key={x.id}
                          type="button"
                          aria-pressed={on}
                          disabled={disabled}
                          onClick={() => toggle(x.id)}
                          className={`flex items-center gap-2.5 rounded-2xl border p-2.5 text-left sm:gap-3 sm:p-3 transition-[background-color,border-color,opacity] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${
                            on ? "border-forest bg-forest/[0.07]" : "border-forest/15 bg-[#F7F0E2] hover:border-forest/40"
                          }`}
                        >
                          <Image src={x.img} alt="" width={48} height={48} className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-serif text-[1.05rem] leading-tight sm:text-lg">{x.label}</span>
                            <span className="text-xs tabular-nums text-forest/65">{x.price ? `+$${x.price}` : "Incluido"}</span>
                          </span>
                          <Check on={on} className="hidden sm:grid" />
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep((v) => Math.max(0, v - 1))}
                disabled={step === 0}
                className="btn border border-forest/25 !px-6 text-forest hover:border-forest disabled:pointer-events-none disabled:opacity-35"
              >
                Atrás
              </button>
              {last ? (
                <a href={order} target="_blank" rel="noopener noreferrer" className="btn-dark !px-7">
                  Pedir esta pizza <Icon name="arrow" size={16} />
                </a>
              ) : (
                <button type="button" onClick={() => setStep((v) => v + 1)} className="btn-dark !px-7">
                  Continuar <Icon name="arrow" size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Vista previa + resumen */}
          <div className="order-1 rounded-[1.75rem] bg-[#E9DEC6] p-4 md:p-6 lg:sticky lg:top-6 lg:order-2">
            <p className="text-center text-xs uppercase tracking-[0.2em] text-forest/60">Tu creación en Olga&rsquo;s</p>
            <div className="mx-auto mt-2 w-full max-w-[520px]">
              <PhotoPizza masa={m.id} salsa={s.id} toppings={tops} scale={t.scale} />
            </div>
            <div className="mt-3 rounded-2xl bg-[#F7F0E2] px-5 py-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-sm text-forest/70">Tu pizza personalizada</p>
                <p className="font-accent text-3xl tabular-nums" aria-live="polite">${total}</p>
              </div>
              <p className="mt-2 font-serif text-lg leading-snug">
                {t.label} · {m.label} · {s.label}
              </p>
              <p className="mt-1 text-sm text-forest/65">{topLabels.length ? topLabels.join(", ") : "Sin ingredientes extra"}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

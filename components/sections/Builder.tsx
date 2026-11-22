"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import {
  BASE_PRICE,
  MAX_TOPPINGS,
  masas,
  salsas,
  toppings as allToppings,
  whatsappLink,
  type ToppingId,
} from "@/data/menu";
import { Icon } from "@/components/ui/Bits";

const PlateScene = dynamic(() => import("@/components/three/Scenes").then((m) => m.PlateScene), {
  ssr: false,
  loading: () => null,
});

function Group({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-forest/15 pt-6">
      <legend className="sr-only">{title}</legend>
      <div className="mb-4 flex items-baseline justify-between">
        <p className="font-serif text-2xl italic text-forest" aria-hidden>{title}</p>
        {note && <p className="text-[13px] tabular-nums text-forest/70">{note}</p>}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

export default function Builder() {
  const [masa, setMasa] = useState<(typeof masas)[number]["id"]>("clasica");
  const [salsa, setSalsa] = useState<(typeof salsas)[number]["id"]>("tradicional");
  const [tops, setTops] = useState<ToppingId[]>(["albahaca", "champinones", "extra-queso"]);

  const m = masas.find((x) => x.id === masa)!;
  const s = salsas.find((x) => x.id === salsa)!;
  const total = useMemo(
    () => BASE_PRICE + m.price + tops.reduce((acc, t) => acc + (allToppings.find((x) => x.id === t)?.price ?? 0), 0),
    [m, tops]
  );

  const toggle = (id: ToppingId) =>
    setTops((cur) => (cur.includes(id) ? cur.filter((t) => t !== id) : cur.length >= MAX_TOPPINGS ? cur : [...cur, id]));

  const order = whatsappLink(
    `¡Hola Olga's! Quisiera esta pizza:\n• Masa: ${m.label}\n• Salsa: ${s.label}\n• Ingredientes: ${
      tops.map((t) => allToppings.find((x) => x.id === t)?.label).join(", ") || "sin ingredientes extra"
    }\nTotal: $${total}`
  );

  return (
    <section id="arma" data-hide-sticky className="scroll-mt-6 bg-cream text-forest">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-28 md:px-10 md:py-36 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <h2 className="text-balance font-display text-6xl leading-[0.9] md:text-[5.5rem]">Arma la tuya</h2>
          <p className="mt-5 max-w-md font-serif text-xl italic text-forest/80">
            Elige la masa, la salsa y hasta cinco ingredientes. La preparamos al momento.
          </p>

          <div className="mt-10 space-y-7">
            <Group title="Masa">
              {masas.map((x) => (
                <button key={x.id} className="chip" aria-pressed={masa === x.id} onClick={() => setMasa(x.id)}>
                  {x.label}
                  {x.price > 0 && <span className="ml-1.5 tabular-nums opacity-70">+${x.price}</span>}
                </button>
              ))}
            </Group>
            <Group title="Salsa">
              {salsas.map((x) => (
                <button key={x.id} className="chip" aria-pressed={salsa === x.id} onClick={() => setSalsa(x.id)}>
                  {x.label}
                </button>
              ))}
            </Group>
            <Group title="Ingredientes" note={`${tops.length} de ${MAX_TOPPINGS}`}>
              {allToppings.map((x) => {
                const on = tops.includes(x.id);
                return (
                  <button
                    key={x.id}
                    className="chip disabled:cursor-not-allowed disabled:opacity-35"
                    aria-pressed={on}
                    disabled={!on && tops.length >= MAX_TOPPINGS}
                    onClick={() => toggle(x.id)}
                  >
                    {x.label}
                    {x.price > 0 && <span className="ml-1.5 tabular-nums opacity-70">+${x.price}</span>}
                  </button>
                );
              })}
            </Group>
          </div>

          <div className="mt-10 flex flex-col gap-5 border-t border-forest/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-baseline gap-3">
              <span className="text-sm text-forest/70">Total</span>
              <span className="font-accent text-4xl tabular-nums leading-none" aria-live="polite">${total}</span>
            </p>
            <a href={order} target="_blank" rel="noopener noreferrer" className="btn-dark">
              Pedir esta pizza <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>

        <div className="relative order-1 mx-auto aspect-square w-full max-w-[560px] lg:order-2">
          <PlateScene crust={m.color} sauce={s.color} toppings={tops} />
        </div>
      </div>
    </section>
  );
}

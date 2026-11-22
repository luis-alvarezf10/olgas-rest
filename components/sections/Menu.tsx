"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import Link from "next/link";
import { menu, whatsappLink, type Category, type MenuItem } from "@/data/menu";
import { Icon } from "@/components/ui/Bits";

// En inicio solo las pizzas; la carta completa vive en /menu
const categories: Category[] = ["Clásicas", "Especiales", "Veganas"];

const PlateScene = dynamic(() => import("@/components/three/Scenes").then((m) => m.PlateScene), {
  ssr: false,
  loading: () => null,
});

const crust = "#E2A960";

function Row({ item, active, onSelect }: { item: MenuItem; active: boolean; onSelect: () => void }) {
  return (
    <li
      onMouseEnter={onSelect}
      onFocus={onSelect}
      className={`group border-b border-forest-line py-6 transition-colors duration-200 first:border-t ${active ? "text-cream" : "text-cream/90"}`}
    >
      <div className="flex items-baseline gap-4">
        <h3 className="font-accent text-[1.5rem] leading-none md:text-[1.75rem]">{item.name}</h3>
        <span aria-hidden className="mb-1.5 flex-1 border-b border-dotted border-cream/30" />
        <span className="font-serif text-2xl tabular-nums">${item.price}</span>
      </div>
      <div className="mt-2 flex items-end justify-between gap-6">
        <p className="max-w-[52ch] text-[15px] leading-relaxed text-cream-dim">
          {item.description}
          {item.badge && <span className="ml-2 font-serif italic text-cream/90">· {item.badge.label}</span>}
        </p>
        <a
          href={whatsappLink(`¡Hola Olga's! Quisiera pedir una ${item.name} ($${item.price}).`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pedir ${item.name}`}
          className="shrink-0 text-sm text-cream underline decoration-cream/40 transition-opacity duration-200 hover:decoration-cream md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
        >
          Pedir
        </a>
      </div>
    </li>
  );
}

export default function Menu() {
  const [cat, setCat] = useState<Category>("Clásicas");
  const items = menu.filter((m) => m.category === cat);
  const [activeId, setActiveId] = useState("margherita");
  const pizzas = items.filter((i) => i.look.sauce);
  const active = pizzas.find((i) => i.id === activeId) ?? pizzas[0];

  return (
    <section id="carta" className="mx-auto max-w-7xl scroll-mt-6 px-5 py-28 md:px-10 md:py-36">
      <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
        <div>
          <h2 className="text-balance font-display text-6xl leading-[0.9] md:text-[5.5rem]">La carta</h2>
          <p className="mt-5 max-w-md font-serif text-xl italic text-cream-dim">
            Pocas pizzas, bien hechas, como en la cocina de Olga.
          </p>

          <div className="mt-12 flex gap-7 overflow-x-auto pb-2 [scrollbar-width:none]" role="tablist" aria-label="Categorías">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => {
                  setCat(c);
                  const first = menu.find((m) => m.category === c);
                  if (first) setActiveId(first.id);
                }}
                className={`relative shrink-0 pb-2 text-[15px] transition-colors duration-200 ${cat === c ? "text-cream" : "text-cream/55 hover:text-cream/85"}`}
              >
                {c}
                <span
                  className={`absolute inset-x-0 bottom-0 h-px origin-left bg-cream transition-transform duration-300 ease-out ${cat === c ? "scale-x-100" : "scale-x-0"}`}
                />
              </button>
            ))}
          </div>

          <ul className="mt-6" role="tabpanel">
            {items.map((item) => (
              <Row key={item.id} item={item} active={item.id === active?.id} onSelect={() => setActiveId(item.id)} />
            ))}
          </ul>
          <Link href="/menu" className="btn-line mt-10">
            Ver la carta completa <Icon name="arrow" size={16} />
          </Link>
        </div>

        <div className="relative hidden lg:block">
          <div className="sticky top-16 aspect-square w-full">
            {active ? (
              <>
                <PlateScene crust={crust} sauce={active.look.sauce} toppings={active.look.toppings} />
                <p className="absolute bottom-2 left-0 right-0 text-center font-serif text-lg italic text-cream-dim">
                  {active.name}
                </p>
              </>
            ) : (
              <div className="grid h-full place-items-center rounded-2xl border border-forest-line">
                <p className="max-w-[24ch] text-center font-serif text-2xl italic text-cream-dim">
                  Para acompañar, lo que Olga preparaba en casa.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

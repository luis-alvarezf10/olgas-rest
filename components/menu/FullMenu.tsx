"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories, categoryInfo, dietLabels, menu, whatsappLink, type Diet, type MenuItem } from "@/data/menu";
import { Icon } from "@/components/ui/Bits";
import { Star, WhatsAppGlyph } from "@/components/ui/Nav";

const PlateScene = dynamic(() => import("@/components/three/Scenes").then((m) => m.PlateScene), {
  ssr: false,
  loading: () => null,
});

/* Iconos de dieta, trazo uniforme */
function DietIcon({ diet, size = 15 }: { diet: Diet; size?: number }) {
  const d = {
    vegetariana: "M5 19c0-8 5-13 14-14-1 9-6 14-14 14Zm0 0 7-7",
    vegana: "M12 21V11m0 0c0-4 3-7 7-7 0 4-3 7-7 7Zm0 2c0-3-2-5-6-5 0 3 2 5 6 5Z",
    picante: "M8 8c4 0 9 3 9 9 0 2-1 3-2 3-6 0-11-6-11-10 0-1 1-2 4-2Zm0 0c0-2 1-4 3-5",
  }[diet];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

function Item({ item, onSelect, active }: { item: MenuItem; onSelect: () => void; active: boolean }) {
  return (
    <li
      onMouseEnter={onSelect}
      onFocus={onSelect}
      className={`group border-b border-forest-line py-6 first:border-t ${active ? "text-cream" : "text-cream/90"}`}
    >
      <div className="flex items-baseline gap-4">
        <h3 className="font-accent text-[1.4rem] leading-tight md:text-[1.6rem]">{item.name}</h3>
        {item.diet?.map((d) => (
          <span key={d} className="translate-y-0.5 text-gold" title={dietLabels[d]}>
            <DietIcon diet={d} />
            <span className="sr-only">{dietLabels[d]}</span>
          </span>
        ))}
        <span aria-hidden className="mb-1.5 flex-1 border-b border-dotted border-cream/30" />
        <span className="font-serif text-2xl tabular-nums">${item.price}</span>
      </div>
      <div className="mt-2 flex items-end justify-between gap-6">
        <p className="max-w-[54ch] text-[15px] leading-relaxed text-cream-dim">
          {item.description}
          {item.badge && <span className="ml-2 font-serif italic text-cream/90">· {item.badge.label}</span>}
        </p>
        <a
          href={whatsappLink(`¡Hola Olga's! Quisiera pedir: ${item.name} ($${item.price}).`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pedir ${item.name}`}
          className="shrink-0 text-sm text-cream underline decoration-cream/40 transition-opacity duration-200 hover:decoration-cream md:opacity-0 md:focus:opacity-100 md:group-hover:opacity-100"
        >
          Pedir
        </a>
      </div>
    </li>
  );
}

export default function FullMenu() {
  const [activeCat, setActiveCat] = useState(categoryInfo[categories[0]].slug);
  const [activeId, setActiveId] = useState("margherita");
  const bar = useRef<HTMLDivElement>(null);
  const pizza = menu.find((m) => m.id === activeId && m.look.sauce) ?? menu.find((m) => m.id === "margherita")!;

  // Categoría activa según lo que se está leyendo
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveCat(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    categories.forEach((c) => {
      const el = document.getElementById(categoryInfo[c].slug);
      if (el) io.observe(el);
    });
    // Arriba de todo, la primera categoría queda activa
    const first = document.getElementById(categoryInfo[categories[0]].slug);
    const onScroll = () => {
      if (first && window.scrollY < first.offsetTop - window.innerHeight * 0.4) setActiveCat(categoryInfo[categories[0]].slug);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Mantener visible la pestaña activa en la barra (móvil)
  useEffect(() => {
    const tab = bar.current?.querySelector<HTMLElement>(`[data-slug="${activeCat}"]`);
    if (tab && bar.current) bar.current.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
  }, [activeCat]);

  const go = (slug: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(slug);
    if (!el) return;
    // Deja el título justo debajo de la barra fija de categorías
    const top = el.getBoundingClientRect().top + window.scrollY - (bar.current?.offsetHeight ?? 56) - 24;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top, behavior: "smooth" });
    history.replaceState(null, "", `#${slug}`);
  };

  return (
    <>
      {/* Encabezado */}
      <header className="mx-auto max-w-7xl px-5 pb-14 pt-16 text-center md:px-10 md:pt-20">
        <Image src="/hero-ornament.webp" alt="" width={181} height={52} className="mx-auto h-auto w-[120px]" />
        <h1 className="mt-4 font-display text-[clamp(3.8rem,10vw,6rem)] leading-[0.9]">La carta</h1>
        <p className="mx-auto mt-5 max-w-xl font-serif text-[1.6rem] italic leading-snug text-cream md:text-[1.9rem]">
          Todo sale del horno de leña, hecho al momento.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3 text-gold" aria-hidden>
          <span className="h-px w-20 bg-gold/80" />
          <Star size={14} />
          <span className="h-px w-20 bg-gold/80" />
        </div>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-cream-dim">
          {(Object.keys(dietLabels) as Diet[]).map((d) => (
            <li key={d} className="flex items-center gap-2">
              <span className="text-gold"><DietIcon diet={d} /></span>
              {dietLabels[d]}
            </li>
          ))}
          <li>Cualquier pizza en masa sin gluten +$30</li>
        </ul>
      </header>

      {/* Barra de categorías fija */}
      <div className="sticky top-0 z-20 border-y border-cream/10 bg-forest/95 backdrop-blur">
        <nav
          ref={bar}
          aria-label="Secciones de la carta"
          className="mx-auto flex max-w-7xl gap-8 overflow-x-auto px-5 [scrollbar-width:none] md:justify-center md:px-10"
        >
          {categories.map((c) => {
            const { slug } = categoryInfo[c];
            const on = activeCat === slug;
            return (
              <a
                key={c}
                href={`#${slug}`}
                data-slug={slug}
                onClick={go(slug)}
                aria-current={on ? "true" : undefined}
                className={`relative shrink-0 py-4 font-serif text-[1.15rem] transition-colors duration-200 ${on ? "text-cream" : "text-cream/55 hover:text-cream/85"}`}
              >
                {c}
                <span className={`absolute inset-x-0 bottom-0 h-0.5 origin-center bg-gold transition-transform duration-300 ease-out ${on ? "scale-x-100" : "scale-x-0"}`} />
              </a>
            );
          })}
        </nav>
      </div>

      {/* Carta */}
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-16 md:px-10 lg:grid-cols-[1fr_0.75fr] lg:gap-20">
        <div className="space-y-20">
          {categories.map((c) => {
            const info = categoryInfo[c];
            const items = menu.filter((m) => m.category === c);
            return (
              <section key={c} id={info.slug} aria-labelledby={`${info.slug}-t`} className="scroll-mt-24">
                <h2 id={`${info.slug}-t`} className="text-balance font-display text-[2.8rem] leading-[0.95] md:text-[3.4rem]">
                  {info.title}
                </h2>
                <p className="mt-3 font-serif text-xl italic text-cream-dim">{info.intro}</p>
                <ul className="mt-8">
                  {items.map((item) => (
                    <Item key={item.id} item={item} active={item.id === pizza.id} onSelect={() => item.look.sauce && setActiveId(item.id)} />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {/* Pizza 3D que cambia al pasar por cada pizza */}
        <aside className="relative hidden lg:block" aria-label="Vista de la pizza">
          <div className="sticky top-24">
            <div className="aspect-square w-full">
              <PlateScene crust="#E2A960" sauce={pizza.look.sauce} toppings={pizza.look.toppings} />
            </div>
            <div className="mt-2 text-center">
              <p className="font-accent text-2xl">{pizza.name}</p>
              <p className="mt-1 font-serif text-lg italic text-cream-dim">Pasa el cursor por una pizza para verla</p>
              <a
                href={whatsappLink(`¡Hola Olga's! Quisiera pedir: ${pizza.name} ($${pizza.price}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid mt-5"
              >
                Pedir {pizza.name} · ${pizza.price}
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Cierre */}
      <section data-hide-sticky className="bg-cream text-forest">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <h2 className="font-display text-5xl leading-[0.95] md:text-6xl">¿Se te antojó?</h2>
            <p className="mt-3 font-serif text-xl italic text-forest/80">Pide por WhatsApp o arma tu pizza a tu gusto.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink("¡Hola Olga's! Quisiera hacer un pedido.")} target="_blank" rel="noopener noreferrer" className="btn-dark !py-4">
              <WhatsAppGlyph size={18} /> Pedir por WhatsApp
            </a>
            <Link href="/#arma" className="btn border border-forest/40 !py-4 text-forest hover:border-forest">
              Arma la tuya <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

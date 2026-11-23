"use client";

/*
 * Pizza de "Arma la tuya" hecha con fotos reales vistas desde arriba:
 * - Base completa según la salsa (cambia con un fundido).
 * - Masa integral / sin gluten: el mismo borde con un filtro, enmascarado solo al anillo.
 * - Ingredientes: piezas sueltas repartidas por el código, que caen al elegirlas.
 */
import Image from "next/image";
import { useMemo } from "react";
import type { ToppingId } from "@/data/menu";

type Props = { masa: string; salsa: string; toppings: ToppingId[]; /** tamaño visual 0–1 (personal, mediana, familiar) */ scale?: number };

const BASES: Record<string, string> = {
  tradicional: "/arma/base-tradicional.webp",
  pesto: "/arma/base-pesto.webp",
  blanca: "/arma/base-blanca.webp",
};

// Filtro del borde por masa (la clásica es la foto tal cual)
const CRUST_FILTER: Record<string, string | null> = {
  clasica: null,
  integral: "sepia(0.35) saturate(1.15) brightness(0.78) hue-rotate(-8deg)",
  "sin-gluten": "brightness(1.08) saturate(0.75) contrast(0.95)",
};

// Archivo, tamaño (% del ancho de la pizza), cantidad y semilla de cada ingrediente.
// El orden define qué queda encima: el queso abajo, la albahaca arriba.
const PIECES: { id: ToppingId; src: string; size: number; count: number; seed: number }[] = [
  { id: "extra-queso", src: "/arma/queso.webp", size: 13, count: 6, seed: 91 },
  { id: "jamon", src: "/arma/jamon.webp", size: 13, count: 6, seed: 23 },
  { id: "pepperoni", src: "/arma/pepperoni.webp", size: 11.5, count: 9, seed: 11 },
  { id: "champinones", src: "/arma/champinon.webp", size: 10, count: 7, seed: 37 },
  { id: "cebolla", src: "/arma/cebolla.webp", size: 11, count: 6, seed: 79 },
  { id: "pimiento", src: "/arma/pimiento.webp", size: 11, count: 7, seed: 51 },
  { id: "aceitunas", src: "/arma/aceituna.webp", size: 6, count: 10, seed: 67 },
  { id: "albahaca", src: "/arma/albahaca.webp", size: 9, count: 6, seed: 103 },
];

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* Reparte n piezas dentro del círculo de queso, sin que se pisen entre ellas */
function scatter(n: number, seed: number) {
  const rand = rng(seed);
  const pts: { x: number; y: number; rot: number; flip: boolean; scale: number }[] = [];
  const maxR = 0.33; // fracción del ancho, para que nada toque el borde
  let tries = 0;
  while (pts.length < n && tries < 600) {
    tries++;
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * maxR;
    const x = 0.5 + Math.cos(a) * r;
    const y = 0.5 + Math.sin(a) * r;
    if (pts.every((p) => Math.hypot(p.x - x, p.y - y) > 0.13)) {
      // redondeo: servidor y navegador deben producir exactamente el mismo valor
      const r2 = (v: number) => Math.round(v * 10000) / 10000;
      pts.push({ x: r2(x), y: r2(y), rot: Math.round(rand() * 360), flip: rand() > 0.5, scale: r2(0.85 + rand() * 0.3) });
    }
  }
  return pts;
}

export default function PhotoPizza({ masa, salsa, toppings, scale = 1 }: Props) {
  const layout = useMemo(() => Object.fromEntries(PIECES.map((p) => [p.id, scatter(p.count, p.seed)])), []);
  const crust = CRUST_FILTER[masa] ?? null;

  return (
    <div className="relative aspect-square w-full">
    <div
      className="absolute inset-0 drop-shadow-[0_24px_30px_rgba(23,57,44,0.28)] transition-transform duration-500 ease-out"
      style={{ transform: `scale(${scale})` }}
    >
      {/* Bases: las tres apiladas, se ve la de la salsa elegida */}
      {Object.entries(BASES).map(([id, src]) => (
        <Image
          key={id}
          src={src}
          alt={id === salsa ? `Pizza con salsa ${id}` : ""}
          fill
          sizes="(min-width: 1024px) 560px, 92vw"
          priority={id === "tradicional"}
          className={`object-contain transition-opacity duration-500 ease-out ${id === salsa ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {/* Borde según la masa: misma foto con filtro, visible solo en el anillo exterior */}
      <Image
        src={BASES[salsa] ?? BASES.tradicional}
        alt=""
        fill
        sizes="(min-width: 1024px) 560px, 92vw"
        className={`object-contain transition-opacity duration-500 ease-out ${crust ? "opacity-100" : "opacity-0"}`}
        style={{
          filter: crust ?? undefined,
          WebkitMaskImage: "radial-gradient(circle closest-side at 50% 50%, transparent 78%, #000 85%)",
          maskImage: "radial-gradient(circle closest-side at 50% 50%, transparent 78%, #000 85%)",
        }}
      />

      {/* Ingredientes */}
      {PIECES.filter((p) => toppings.includes(p.id)).map((p) =>
        layout[p.id].map((pt, i) => (
          <div
            key={`${p.id}-${i}`}
            className="pizza-piece absolute"
            style={{
              left: `${(pt.x * 100).toFixed(2)}%`,
              top: `${(pt.y * 100).toFixed(2)}%`,
              width: `${(p.size * pt.scale).toFixed(2)}%`,
              animationDelay: `${i * 55}ms`,
            }}
          >
            <Image
              src={p.src}
              alt=""
              width={360}
              height={360}
              sizes="90px"
              className="h-auto w-full drop-shadow-[0_2px_2px_rgba(60,25,5,0.45)]"
              style={{ transform: `rotate(${pt.rot}deg) scaleX(${pt.flip ? -1 : 1})` }}
            />
          </div>
        ))
      )}
    </div>
    </div>
  );
}

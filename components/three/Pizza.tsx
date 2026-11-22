"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ToppingId } from "@/data/menu";

export const R = 1.6;

/* PRNG determinista para que las posiciones no cambien entre renders */
export function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function scatter(count: number, seed: number, maxR = R * 0.78) {
  const rand = rng(seed);
  const pts: { x: number; z: number; rot: number; s: number }[] = [];
  let tries = 0;
  while (pts.length < count && tries < 500) {
    tries++;
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * maxR;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (pts.every((p) => Math.hypot(p.x - x, p.z - z) > 0.32)) {
      pts.push({ x, z, rot: rand() * Math.PI * 2, s: 0.85 + rand() * 0.3 });
    }
  }
  return pts;
}

/* Textura de queso derretido generada en canvas */
export function useCheeseTexture(sauce: string, extra: boolean) {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const size = 512;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const ctx = c.getContext("2d")!;
    // sauce "transparent": solo el queso, para superponerlo sobre la salsa
    if (sauce !== "transparent") {
      ctx.fillStyle = sauce;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    const rand = rng(extra ? 99 : 7);
    const blobs = extra ? 120 : 70;
    for (let i = 0; i < blobs; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * size * 0.42;
      const x = size / 2 + Math.cos(a) * r;
      const y = size / 2 + Math.sin(a) * r;
      const br = 20 + rand() * (extra ? 50 : 38);
      const g = ctx.createRadialGradient(x, y, 0, x, y, br);
      g.addColorStop(0, "#FFF4D2");
      g.addColorStop(0.55, "#F7DB93");
      g.addColorStop(1, "rgba(240,190,90,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, br, 0, Math.PI * 2);
      ctx.fill();
    }
    // manchas tostadas
    for (let i = 0; i < 40; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * size * 0.44;
      ctx.fillStyle = `rgba(160,90,30,${0.15 + rand() * 0.25})`;
      ctx.beginPath();
      ctx.arc(size / 2 + Math.cos(a) * r, size / 2 + Math.sin(a) * r, 3 + rand() * 7, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, [sauce, extra]);
}

/* Textura de borde con quemaditos de horno de leña */
export function useCrustTexture(color: string) {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 64;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 512, 64);
    const rand = rng(42);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(${40 + rand() * 30},${20 + rand() * 15},10,${0.25 + rand() * 0.55})`;
      ctx.beginPath();
      ctx.ellipse(rand() * 512, rand() * 64, 2 + rand() * 9, 1 + rand() * 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }, [color]);
}

/* Cada ingrediente cae desde arriba y rebota al llegar */
function Falling({
  children,
  x,
  z,
  rot,
  delay,
  animate,
  y = 0.13,
}: {
  children: React.ReactNode;
  x: number;
  z: number;
  rot: number;
  delay: number;
  animate: boolean;
  y?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const DROP = 0.7;
  const DUR = 0.55;
  const state = useRef({ t: -delay, done: !animate });
  useFrame((_, dt) => {
    const g = ref.current;
    const s = state.current;
    if (!g || s.done) return;
    s.t += dt;
    if (s.t < 0) {
      g.visible = false;
      return;
    }
    g.visible = true;
    const p = Math.min(1, s.t / DUR);
    const e = 1 - Math.pow(1 - p, 4); // ease-out quart, sin rebote
    g.position.y = y + DROP * (1 - e);
    g.scale.setScalar(0.85 + 0.15 * e);
    if (p >= 1) s.done = true;
  });
  return (
    <group ref={ref} position={[x, animate ? y + DROP : y, z]} rotation={[0, rot, 0]} visible={!animate}>
      {children}
    </group>
  );
}

export function Topping({ id }: { id: ToppingId }) {
  switch (id) {
    case "pepperoni":
      return (
        <mesh castShadow>
          <cylinderGeometry args={[0.19, 0.19, 0.035, 24]} />
          <meshStandardMaterial color="#A7261A" roughness={0.45} />
        </mesh>
      );
    case "jamon":
      return (
        <mesh castShadow rotation={[0, 0, 0.05]}>
          <boxGeometry args={[0.34, 0.025, 0.22]} />
          <meshStandardMaterial color="#E9969A" roughness={0.6} />
        </mesh>
      );
    case "champinones":
      return (
        <group>
          <mesh castShadow position={[0, 0.03, 0]} scale={[1, 0.45, 1]}>
            <sphereGeometry args={[0.13, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#CDBBA0" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.01, 0]}>
            <cylinderGeometry args={[0.05, 0.06, 0.04, 10]} />
            <meshStandardMaterial color="#E9DDC6" />
          </mesh>
        </group>
      );
    case "pimiento":
      return (
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.12, 0.028, 8, 20, Math.PI * 1.3]} />
          <meshStandardMaterial color="#3E8E2E" roughness={0.35} />
        </mesh>
      );
    case "aceitunas":
      return (
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.06, 0.03, 10, 18]} />
          <meshStandardMaterial color="#1E1A1A" roughness={0.25} />
        </mesh>
      );
    case "cebolla":
      return (
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.15, 0.015, 6, 24, Math.PI]} />
          <meshStandardMaterial color="#9C4B8A" roughness={0.4} />
        </mesh>
      );
    case "extra-queso":
      return (
        <mesh castShadow scale={[1, 0.18, 1]}>
          <sphereGeometry args={[0.2, 16, 12]} />
          <meshStandardMaterial color="#FFF1C9" roughness={0.5} />
        </mesh>
      );
    case "albahaca":
      return (
        <mesh castShadow rotation={[0, 0, 0.12]} scale={[1, 0.12, 0.55]}>
          <sphereGeometry args={[0.2, 16, 10]} />
          <meshStandardMaterial color="#3F7D2C" roughness={0.4} />
        </mesh>
      );
  }
}

export const SEEDS: Record<ToppingId, [number, number]> = {
  pepperoni: [11, 9],
  jamon: [23, 6],
  champinones: [37, 7],
  pimiento: [51, 7],
  aceitunas: [67, 9],
  cebolla: [79, 6],
  "extra-queso": [91, 7],
  albahaca: [103, 5],
};

export type PizzaProps = {
  crust?: string;
  sauce?: string;
  toppings?: ToppingId[];
  animateToppings?: boolean;
};

export default function Pizza({
  crust = "#E2A960",
  sauce = "#C2341F",
  toppings = ["pepperoni", "albahaca", "aceitunas"],
  animateToppings = false,
}: PizzaProps) {
  const cheese = useCheeseTexture(sauce, toppings.includes("extra-queso"));
  const crustTex = useCrustTexture(crust);

  const placed = useMemo(
    () =>
      toppings.map((id) => {
        const [seed, n] = SEEDS[id];
        return { id, pts: scatter(n, seed) };
      }),
    [toppings]
  );

  return (
    <group>
      {/* Base de masa */}
      <mesh receiveShadow castShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[R, R * 0.97, 0.12, 96]} />
        <meshStandardMaterial color={crust} roughness={0.9} />
      </mesh>
      {/* Borde inflado */}
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}>
        <torusGeometry args={[R - 0.06, 0.17, 24, 128]} />
        <meshStandardMaterial map={crustTex ?? undefined} color="#ffffff" roughness={0.85} />
      </mesh>
      {/* Salsa + queso */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.065, 0]}>
        <circleGeometry args={[R - 0.16, 96]} />
        <meshStandardMaterial map={cheese ?? undefined} roughness={0.55} />
      </mesh>

      {placed.map(({ id, pts }, ti) =>
        pts.map((p, i) => (
          <Falling
            key={`${id}-${i}`}
            x={p.x}
            z={p.z}
            rot={p.rot}
            delay={animateToppings ? i * 0.035 + ti * 0.015 : 0}
            animate={animateToppings}
            y={id === "extra-queso" ? 0.08 : 0.09}
          >
            <group scale={p.s}>
              <Topping id={id} />
            </group>
          </Falling>
        ))
      )}
    </group>
  );
}

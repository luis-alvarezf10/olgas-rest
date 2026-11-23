"use client";

/*
 * "Del horno a tu mesa": escena 3D guiada por el scroll (inspirada en la skill
 * scroll-world). El scroll no reproduce una animación: mueve el tiempo de la
 * escena, así que todo es reversible al subir.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import type { ToppingId } from "@/data/menu";
import { R, SEEDS, Topping, rng, scatter, useCheeseTexture } from "./Pizza";

export const STAGES = 6;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, i: number) => clamp01(p * STAGES - i); // avance local de la etapa i
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const smooth = (t: number) => t * t * (3 - 2 * t);

// Cámara: una pose por frontera de etapa (posición, objetivo)
const CAM: [number, number, number, number, number, number][] = [
  [0, 8.6, 2.0, 0, 0, 0],
  [0, 7.4, 3.0, 0, 0, 0],
  [2.7, 6.0, 4.3, 0, 0, 0],
  [-2.5, 6.2, 4.1, 0, 0, 0],
  [0, 7.0, 3.3, 0, 0, 0],
  [5.2, 3.3, 6.3, 0, 0.1, 0],
  [2.0, 5.0, 6.3, 0, 0, 0.2],
];

const RAW = new THREE.Color("#EED8AA");
const BAKED = new THREE.Color("#E0A45C");
const STORY_TOPPINGS: ToppingId[] = ["albahaca", "champinones", "aceitunas", "pepperoni"];

function useCharTexture() {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 64;
    const ctx = c.getContext("2d")!;
    const rand = rng(42);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(${40 + rand() * 30},${20 + rand() * 15},10,${0.3 + rand() * 0.55})`;
      ctx.beginPath();
      ctx.ellipse(rand() * 512, rand() * 64, 2 + rand() * 9, 1 + rand() * 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }, []);
}

function BuildingPizza({ progress }: { progress: MutableRefObject<number> }) {
  const root = useRef<THREE.Group>(null);
  const base = useRef<THREE.MeshStandardMaterial>(null);
  const crust = useRef<THREE.MeshStandardMaterial>(null);
  const char = useRef<THREE.MeshStandardMaterial>(null);
  const sauce = useRef<THREE.Mesh>(null);
  const cheese = useRef<THREE.Mesh>(null);
  const cheeseMat = useRef<THREE.MeshStandardMaterial>(null);
  const oven = useRef<THREE.PointLight>(null);
  const pieces = useRef<(THREE.Group | null)[]>([]);

  const cheeseTex = useCheeseTexture("transparent", true);
  const charTex = useCharTexture();
  const placed = useMemo(
    () =>
      STORY_TOPPINGS.flatMap((id, ti) => {
        const [s, n] = SEEDS[id];
        return scatter(n, s).map((pt, i) => ({ id, ...pt, order: ti + i * 0.12 }));
      }),
    []
  );
  const maxOrder = Math.max(...placed.map((p) => p.order));

  const { camera } = useThree();
  const camPos = useRef(new THREE.Vector3(...CAM[0].slice(0, 3)));
  const camTarget = useRef(new THREE.Vector3());
  const tmpPos = new THREE.Vector3();
  const tmpTarget = new THREE.Vector3();

  useFrame((state, dt) => {
    const p = progress.current;

    // Cámara: interpolación suave entre poses + amortiguado
    const f = p * STAGES;
    const i = Math.min(STAGES - 1, Math.floor(f));
    const t = smooth(clamp01(f - i));
    const a = CAM[i];
    const b = CAM[i + 1];
    tmpPos.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
    tmpTarget.set(a[3] + (b[3] - a[3]) * t, a[4] + (b[4] - a[4]) * t, a[5] + (b[5] - a[5]) * t);
    // En pantallas verticales la cámara se aleja para que la pizza quepa a lo ancho
    const aspect = state.size.width / state.size.height;
    if (aspect < 1) tmpPos.multiplyScalar(Math.min(1.9, 1 / aspect) * 0.95);
    const k = 1 - Math.exp(-6 * dt);
    camPos.current.lerp(tmpPos, k);
    camTarget.current.lerp(tmpTarget, k);
    camera.position.copy(camPos.current);
    camera.lookAt(camTarget.current);

    // Encuadre: en escritorio la pizza se corre a la derecha (el texto va a la izquierda);
    // en móvil sube para dejar sitio al texto abajo
    const { width: w, height: h } = state.size;
    const pc = camera as THREE.PerspectiveCamera;
    // Mismo corte que el diseño: lado a lado desde 1024px, apilado debajo
    if (w >= 1024 && w / h > 1) pc.setViewOffset(w, h, -w * 0.06, 0, w, h);
    else pc.setViewOffset(w, h, 0, h * 0.15, w, h);

    // Giro lento + medio giro a lo largo del recorrido
    if (root.current) root.current.rotation.y = state.clock.elapsedTime * 0.05 + p * Math.PI;

    // 0 · Masa
    const dough = easeOut(seg(p, 0));
    if (root.current) root.current.scale.setScalar(0.86 + 0.14 * dough);

    // 1 · Salsa que se extiende desde el centro
    const s = easeOut(seg(p, 1));
    if (sauce.current) {
      sauce.current.visible = s > 0.001;
      sauce.current.scale.set(Math.max(0.001, s), 1, Math.max(0.001, s));
    }

    // 2 · Queso
    const c = easeOut(seg(p, 2));
    if (cheese.current && cheeseMat.current) {
      cheese.current.visible = c > 0.001;
      cheeseMat.current.opacity = c;
      cheese.current.scale.setScalar(0.85 + 0.15 * c);
    }

    // 3 · Ingredientes: cada pieza cae en su turno (reversible con el scroll)
    const tp = seg(p, 3);
    placed.forEach((pt, idx) => {
      const g = pieces.current[idx];
      if (!g) return;
      const start = (pt.order / maxOrder) * 0.7;
      const local = easeOut(clamp01((tp - start) / 0.3));
      g.visible = local > 0.001;
      g.position.y = 0.09 + 0.9 * (1 - local);
      g.scale.setScalar(pt.s * (0.7 + 0.3 * local));
    });

    // 4 · Horno: el borde se dora y aparece el tostado
    const bake = smooth(seg(p, 4));
    base.current?.color.copy(RAW).lerp(BAKED, bake);
    crust.current?.color.copy(RAW).lerp(BAKED, bake);
    if (char.current) char.current.opacity = bake;
    if (oven.current) {
      const glow = Math.sin(Math.PI * clamp01(p * STAGES - 4)); // sube y baja durante el horneado
      oven.current.intensity = 4 + 40 * glow;
    }
  });

  return (
    <group ref={root}>
      <pointLight ref={oven} position={[0, 0.6, -2.4]} color="#FF7A2E" distance={8} intensity={4} />
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[R, R * 0.97, 0.12, 96]} />
        <meshStandardMaterial ref={base} color={RAW} roughness={0.9} />
      </mesh>
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}>
        <torusGeometry args={[R - 0.06, 0.17, 24, 128]} />
        <meshStandardMaterial ref={crust} color={RAW} roughness={0.85} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}>
        <torusGeometry args={[R - 0.06, 0.1735, 24, 128]} />
        <meshStandardMaterial ref={char} map={charTex ?? undefined} transparent opacity={0} depthWrite={false} roughness={0.9} />
      </mesh>
      <mesh ref={sauce} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.062, 0]} visible={false}>
        <circleGeometry args={[R - 0.16, 96]} />
        <meshStandardMaterial color="#B8301C" roughness={0.5} />
      </mesh>
      <mesh ref={cheese} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.068, 0]} visible={false}>
        <circleGeometry args={[R - 0.18, 96]} />
        <meshStandardMaterial ref={cheeseMat} map={cheeseTex ?? undefined} transparent opacity={0} depthWrite={false} roughness={0.55} />
      </mesh>
      {placed.map((pt, idx) => (
        <group
          key={`${pt.id}-${idx}`}
          ref={(g) => {
            pieces.current[idx] = g;
          }}
          position={[pt.x, 1, pt.z]}
          rotation={[0, pt.rot, 0]}
          visible={false}
        >
          <Topping id={pt.id} />
        </group>
      ))}
    </group>
  );
}

export default function StoryScene({ progress, active }: { progress: MutableRefObject<number>; active: boolean }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 6.6, 0.01], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.5} color="#FFF1DC" />
      <directionalLight position={[2.5, 6, 3]} intensity={2.3} color="#FFE2B8" castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} />
      <hemisphereLight args={["#FFF6E6", "#17392C", 0.45]} />
      <BuildingPizza progress={progress} />
      <ContactShadows position={[0, -0.08, 0]} opacity={0.5} scale={6} blur={2.4} far={2} color="#0A1F17" />
    </Canvas>
  );
}

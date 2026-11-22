"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import Pizza, { type PizzaProps } from "./Pizza";

function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} color="#FFF1DC" />
      <directionalLight
        position={[2.5, 6, 3]}
        intensity={2.4}
        color="#FFE2B8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      {/* Contraluz cálido, como el resplandor del horno */}
      <pointLight position={[-3.5, 1.5, -3]} intensity={10} color="#FFB070" />
      <hemisphereLight args={["#FFF6E6", "#17392C", 0.45]} />
    </>
  );
}

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Turntable({ children, speed = 0.12 }: { children: React.ReactNode; speed?: number }) {
  const ref = useRef<THREE.Group>(null);
  const still = useRef(reduced());
  useFrame((_, dt) => {
    if (ref.current && !still.current) ref.current.rotation.y += dt * speed;
  });
  return <group ref={ref}>{children}</group>;
}

/* Vista cenital de estudio, usada en el menú y en "Arma la tuya" */
export function PlateScene(props: PizzaProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 4.3, 3.6], fov: 38 }}
      gl={{ alpha: true }}
      onCreated={({ camera }) => camera.lookAt(0, -0.1, 0)}
    >
      <Lights />
      <Turntable>
        <Pizza {...props} animateToppings={!reduced()} />
      </Turntable>
      <ContactShadows position={[0, -0.08, 0]} opacity={0.55} scale={6} blur={2.4} far={2} color="#0A1F17" />
    </Canvas>
  );
}
